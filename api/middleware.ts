import jwt from 'jsonwebtoken';
import { JWT_SECRET } from './state';

export const verifyToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Akses ditolak. Silakan login terlebih dahulu.' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Sesi login telah kadaluarsa. Silakan login kembali.' });
  }
};

export const verifyAdmin = (req: any, res: any, next: any) => {
  verifyToken(req, res, () => {
    if (req.user && req.user.role === 'admin') {
      next();
    } else {
      return res.status(403).json({ error: 'Hanya Admin Dayat Racing yang memiliki akses ke halaman ini.' });
    }
  });
};
