import { Router } from 'express';
import { sendContactEmail } from '../services/email.js';
import { contactSchema } from '../validation/contact.js';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const parsed = contactSchema.safeParse(req.body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return res.status(400).json({
        message: firstIssue?.message || 'Invalid contact form payload.',
      });
    }

    const { delivered } = await sendContactEmail(parsed.data);

    if (!delivered) {
      console.log('Contact form submission accepted without SMTP delivery:', parsed.data);
    }

    return res.status(200).json({
      message: delivered
        ? 'Message sent successfully.'
        : 'Message received. Email delivery is not configured on this server yet.',
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
