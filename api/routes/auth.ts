import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { supabase } from '../../src/db/index';
import { JWT_SECRET } from '../state';
import { verifyToken } from '../middleware';

const router = Router();
const BCRYPT_HASH_PATTERN = /^\$2[aby]\$\d{2}\$/;

const databaseUnavailable = (res: any) =>
  res.status(503).json({
    error:
      'Database Supabase belum terhubung. Periksa SUPABASE_URL dan SUPABASE_SECRET_KEY di Environment Variables Vercel, lalu lakukan Redeploy.',
  });

const createToken = (user: any) =>
  jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

const toPublicUser = (user: any) => ({
  id: user.id,
  email: user.email,
  name: user.name,
  role: user.role,
  phone: user.phone,
  address: user.address,
});

router.post('/register', async (req: any, res: any) => {
  try {
    if (!supabase) return databaseUnavailable(res);

    const { email, password, name, phone, address } = req.body || {};

    if (!email || !password || !name) {
      return res.status(400).json({
        error: 'Nama, email, dan kata sandi wajib diisi.',
      });
    }

    const cleanEmail = String(email).toLowerCase().trim();
    const cleanName = String(name).trim();
    const cleanPassword = String(password);

    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
      return res.status(400).json({ error: 'Format email tidak valid.' });
    }

    if (cleanPassword.length < 6) {
      return res.status(400).json({
        error: 'Kata sandi minimal 6 karakter.',
      });
    }

    const { data: existingUser, error: checkError } = await supabase
      .from('users')
      .select('id')
      .eq('email', cleanEmail)
      .maybeSingle();

    if (checkError) {
      console.error('Supabase register check error:', checkError);
      return res.status(500).json({
        error: 'Gagal memeriksa data pengguna.',
      });
    }

    if (existingUser) {
      return res.status(409).json({
        error: 'Email sudah terdaftar. Silakan login.',
      });
    }

    const hashedPassword = await bcrypt.hash(cleanPassword, 10);
    const id = `usr_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    // Registrasi publik selalu membuat akun pembeli.
    const { data: newUser, error: insertError } = await supabase
      .from('users')
      .insert({
        id,
        email: cleanEmail,
        password: hashedPassword,
        name: cleanName,
        role: 'buyer',
        phone: phone ? String(phone).trim() : '',
        address: address ? String(address).trim() : '',
      })
      .select('id, email, name, role, phone, address')
      .single();

    if (insertError || !newUser) {
      console.error('Supabase register insert error:', insertError);
      return res.status(500).json({
        error: 'Gagal menyimpan akun baru.',
      });
    }

    return res.status(201).json({
      token: createToken(newUser),
      user: newUser,
    });
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({
      error: 'Gagal mendaftarkan akun. Silakan coba lagi.',
    });
  }
});

router.post('/login', async (req: any, res: any) => {
  try {
    if (!supabase) return databaseUnavailable(res);

    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email dan kata sandi wajib diisi.',
      });
    }

    const cleanEmail = String(email).toLowerCase().trim();
    const submittedPassword = String(password);

    const { data: user, error: findError } = await supabase
      .from('users')
      .select('id, email, password, name, role, phone, address')
      .eq('email', cleanEmail)
      .maybeSingle();

    if (findError) {
      console.error('Supabase login query error:', findError);
      return res.status(500).json({
        error: 'Gagal mengakses database pengguna.',
      });
    }

    if (!user) {
      return res.status(401).json({
        error: 'Email atau kata sandi salah.',
      });
    }

    const storedPassword = String(user.password || '');
    let passwordMatches = false;

    if (BCRYPT_HASH_PATTERN.test(storedPassword)) {
      passwordMatches = await bcrypt.compare(submittedPassword, storedPassword);
    } else {
      // Kompatibilitas untuk data lama yang masih menyimpan password biasa.
      passwordMatches = submittedPassword === storedPassword;

      if (passwordMatches) {
        const upgradedHash = await bcrypt.hash(submittedPassword, 10);
        const { error: upgradeError } = await supabase
          .from('users')
          .update({ password: upgradedHash })
          .eq('id', user.id);

        if (upgradeError) {
          console.warn('Gagal mengubah password lama menjadi hash:', upgradeError);
        }
      }
    }

    if (!passwordMatches) {
      return res.status(401).json({
        error: 'Email atau kata sandi salah.',
      });
    }

    const publicUser = toPublicUser(user);

    return res.json({
      token: createToken(publicUser),
      user: publicUser,
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      error: 'Login gagal. Silakan coba lagi.',
    });
  }
});

router.get('/me', verifyToken, async (req: any, res: any) => {
  try {
    if (!supabase) return databaseUnavailable(res);

    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, name, role, phone, address')
      .eq('id', req.user.id)
      .maybeSingle();

    if (error) {
      console.error('Supabase auth/me error:', error);
      return res.status(500).json({
        error: 'Gagal memuat profil pengguna.',
      });
    }

    if (!user) {
      return res.status(404).json({
        error: 'Pengguna tidak ditemukan.',
      });
    }

    return res.json({ user });
  } catch (error) {
    console.error('Auth me error:', error);
    return res.status(500).json({
      error: 'Gagal memuat profil pengguna.',
    });
  }
});

export default router;
