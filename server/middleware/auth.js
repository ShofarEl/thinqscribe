import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export default async function auth(req, res, next) {
  const header = req.header('Authorization');
  const expired = () => res.status(401).json({ message: 'Your session has expired. Sign in again.' });

  if (!header?.startsWith('Bearer ')) return expired();

  try {
    const session = jwt.verify(header.slice(7), process.env.JWT_SECRET, { algorithms: ['HS256'] });
    if (session.purpose !== 'session' || typeof session.userId !== 'string' || !Number.isInteger(session.sessionVersion)) {
      return expired();
    }

    const user = await User.findById(session.userId).select('-password');
    if (!user || session.sessionVersion !== user.sessionVersion) return expired();

    req.user = user;
    next();
  } catch {
    return expired();
  }
}
