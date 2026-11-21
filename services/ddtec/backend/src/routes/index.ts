import { Router } from 'express';
import { getHome, getHealth } from '../controllers/home.controller';
import authRoutes from './auth.routes';
import contactRoutes from './contact.routes';
import productsRoutes from './products.routes';
import cartRoutes from './cart.routes';
import adminRoutes from './admin.routes';
import orderRoutes from './order.routes';
import couponRoutes from './coupon.routes';
import blogRoutes from './blog.routes';
import categoryRoutes from './category.routes';
import billRoutes from './bill.routes';
import settingsRoutes from './settings';
import dynamicRouteRoutes from './route.routes';
import accountingRoutes from './accounting.route';
import inventoryRoutes from './inventory.route';
import hubRoutes from './hub.route';
import quotationItemRoutes from './quotationItem.routes';
import quotationRoutes from './quotation.routes';
import scheduledEmailRoutes from './scheduledEmail.routes';
import purchaseRecordRoutes from './purchaseRecord.routes';
import crmContactRoutes from './crmContact.routes';
import deliveryRoutes from './delivery.routes';
import leadRoutes from './lead.routes';
import leadStageRoutes from './leadStage.routes';
import clientRoutes from './client.routes';
import companyRoutes from './company.routes';
import reviewRoutes from './review.routes';
import invoiceRoutes from './invoice.routes';
import {
    getSellerDetails,
    updateSellerDetails,
    resetSellerDetails,
    getPaymentDetails,
    updatePaymentDetails,
    resetPaymentDetails
} from '../controllers/settingsController';
import { requireAdminOrSystemAdmin } from './settings';
import { auth } from '../middleware/auth.middleware';

const router = Router();

router.get('/', getHome);
router.get('/health', getHealth);
router.use('/auth', authRoutes);
router.use('/contact', contactRoutes);
router.use('/products', productsRoutes);
router.use('/cart', cartRoutes);
router.use('/admin/scheduled-emails', scheduledEmailRoutes);
router.use('/scheduled-emails', scheduledEmailRoutes);
router.use('/admin', adminRoutes);
router.use('/orders', orderRoutes);
router.use('/coupons', couponRoutes);
router.use('/blogs', blogRoutes);
router.use('/categories', categoryRoutes);
router.use('/bills', billRoutes);
router.use('/settings', settingsRoutes);
router.use('/dynamic-routes', dynamicRouteRoutes);
router.use('/accounting', accountingRoutes);
router.use('/inventory', inventoryRoutes);
router.use('/hubs', hubRoutes);
router.use('/quotation-items', quotationItemRoutes);
router.use('/quotation', quotationRoutes);
router.use('/purchases', purchaseRecordRoutes);
router.use('/inventory-records', purchaseRecordRoutes);
router.use('/contacts', crmContactRoutes);
router.use('/leads', leadRoutes);
router.use('/lead-stages', leadStageRoutes);
router.use('/clients', clientRoutes);
router.use('/companies', companyRoutes);
router.use('/reviews', reviewRoutes);
router.use('/delivery', deliveryRoutes);
router.use('/pincode', deliveryRoutes);
router.use('/invoices', invoiceRoutes);

const sellerRouter = Router();
sellerRouter.get('/', getSellerDetails);
sellerRouter.put('/', auth as any, requireAdminOrSystemAdmin, updateSellerDetails);
sellerRouter.post('/', auth as any, requireAdminOrSystemAdmin, updateSellerDetails);
sellerRouter.delete('/', auth as any, requireAdminOrSystemAdmin, resetSellerDetails);
router.use('/seller-details', sellerRouter);

const paymentRouter = Router();
paymentRouter.get('/', getPaymentDetails);
paymentRouter.put('/', auth as any, requireAdminOrSystemAdmin, updatePaymentDetails);
paymentRouter.post('/', auth as any, requireAdminOrSystemAdmin, updatePaymentDetails);
paymentRouter.delete('/', auth as any, requireAdminOrSystemAdmin, resetPaymentDetails);
router.use('/payment-details', paymentRouter);

export default router;
