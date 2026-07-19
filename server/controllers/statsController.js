import { F1Service } from '../services/f1Service.js';

export const getStats = async (req, res, next) => {
  try {
    const stats = await F1Service.getGeorgeRussellStats();
    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};
