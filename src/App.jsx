import React from "react";
import Layout from "./Layout";
import "./index.css";
import { Route, Routes } from "react-router-dom";
// import Landing from "./Component/Landing";
import Signin from "./Component/SignInComp/Signin";
import Signup from "./Component/SignUpComp/Signup";
import Cart from "./Component/CartComp/Cart";

import Wishlist from "./Component/WhishlistComp/Whishlist";
import EditProfile from "./Component/EditProfileComp/EditProfile";
import SavedAddress from "./Component/EditProfileComp/SavedAddres";
import OrderSummary from "./Component/EditProfileComp/Orders";
import ProductDetails from "./Component/ProductCardComp/ProductDetails";
import Dashboard from "./Component/AdminDashboard";
import ProtectedRoute from "./ProtectedRoute";
import HotDeals from "./Component/MenuPage/HotDeals";
import Laptop from "./Component/MenuPage/Laptop";
import Categories from "./Component/MenuPage/Categories";
// import SmartPhones from "./Component/MenuPage/SmartPhones";
import Cameras from "./Component/MenuPage/Cameras";
import Accessories from "./Component/MenuPage/Accessories";
import ForgotPassword from "./Component/ForgotPassword/ForgotPassword";
import OrderBuy from "./Component/OrderBuyPage/OrderBuy";
import AdminLayout from "./Component/AdminDashboardComp/AdminLayout/AdminLayout";
import AdminDashboard from "./Component/AdminDashboardComp/AdminLayout/AdminDashboard";
import AdminLogin from "./Component/AdminDashboardComp/AdminLayout/AdminLogin";
import ProductList from "./Component/AdminDashboardComp/AdminAddProduct/ProductList";
import CreateProduct from "./Component/AdminDashboardComp/AdminAddProduct/CreateProduct";
import ShippingOrder from "./Component/AdminDashboardComp/AdminReceiveOrders/Shippment";
import AdminUserTable from "./Component/AdminDashboardComp/AdminUserTable";
import Delivered from "./Component/AdminDashboardComp/AdminReceiveOrders/Delivered";
import SalesOrder from "./Component/AdminDashboardComp/AdminReceiveOrders/SalesOrder";
import UploadFile from "./Component/AdminDashboardComp/AdminAddProduct/UploadFile";
import AdminTransactionTable from "./Component/AdminDashboardComp/AdminTransactionTable";
import AdminCoupon from "./Component/AdminDashboardComp/AdminCoupon/CreateCoupon";
import CouponList from "./Component/AdminDashboardComp/AdminCoupon/CouponList";
import DelayedSuspense from "./Component/DelayedComp/DelayLoader.jsx";
import AdminRegister from "./Component/AdminDashboardComp/AdminLayout/AdminRegister.jsx";
import RefundRequest from "./Component/AdminDashboardComp/AdminRefund/RefundRequest.jsx";
import ApprovedRefund from "./Component/AdminDashboardComp/AdminRefund/ApprovedRefund.jsx";
import RejectRefund from "./Component/AdminDashboardComp/AdminRefund/RejectRefund.jsx";
import RefundConfiguration from "./Component/AdminDashboardComp/AdminRefund/RefundConfiguration.jsx";
import AddDeliveryBoy from "./Component/AdminDashboardComp/Admin DeliveryBoy/AddDeliveryBoy.jsx";
import ListDeliveryBoy from "./Component/AdminDashboardComp/Admin DeliveryBoy/ListDeliveryBoy.jsx";
import PaymentHistories from "./Component/AdminDashboardComp/Admin DeliveryBoy/PaymentHistories.jsx";
import CollectedHistories from "./Component/AdminDashboardComp/Admin DeliveryBoy/CollectedHistories.jsx";
import CancelRequest from "./Component/AdminDashboardComp/Admin DeliveryBoy/CancelRequest.jsx";
import Configuration from "./Component/AdminDashboardComp/Admin DeliveryBoy/Configuration.jsx";
import ProductQueries from "./Component/AdminDashboardComp/AdminReceiveOrders/ProductQueries.jsx";
import ProductReviews from "./Component/AdminDashboardComp/AdminReceiveOrders/ProductReviews.jsx";
import PaymentMethods from "./Component/AdminDashboardComp/Admin PaymentMethods/PaymentMethods.jsx";
import RegisterForm from "./Component/AdminDashboardComp/AdminAffiliateSystem/RegisterForm.jsx";
import AffiliateConfiguration from "./Component/AdminDashboardComp/AdminAffiliateSystem/AffiliateConfiguration.jsx";
import AffiliateUser from "./Component/AdminDashboardComp/AdminAffiliateSystem/AffiliateUser.jsx";
import ReferralUser from "./Component/AdminDashboardComp/AdminAffiliateSystem/ReferralUser.jsx";
import WithDrawRequest from "./Component/AdminDashboardComp/AdminAffiliateSystem/WithDrawRequest.jsx";
import AffiliateLogs from "./Component/AdminDashboardComp/AdminAffiliateSystem/AffiliateLogs.jsx";
import CustomersList from "./Component/AdminDashboardComp/AdminCustomers/CustomersList.jsx";
import ClassifiedPackages from "./Component/AdminDashboardComp/AdminCustomers/ClassifiedPackages.jsx";
import ClassifiedProduct from "./Component/AdminDashboardComp/AdminCustomers/ClassifiedProduct.jsx";
import ClubPointConfiguration from "./Component/AdminDashboardComp/AdminClubPointsSystem/ClubPointConfiguraction.jsx";
import SetProductPoint from "./Component/AdminDashboardComp/AdminClubPointsSystem/SetProductPoint.jsx";
import UsersPoints from "./Component/AdminDashboardComp/AdminClubPointsSystem/UsersPoints.jsx";
import AllStaff from "./Component/AdminDashboardComp/AdminStaff/AllStaff.jsx";
import StaffPermissions from "./Component/AdminDashboardComp/AdminStaff/StaffPermissions.jsx";
import AddNewNotes from "./Component/AdminDashboardComp/AdminNotes/AddNewNotes.jsx";
import NoteList from "./Component/AdminDashboardComp/AdminNotes/NoteList.jsx";
import AddNewAuctionProduct from "./Component/AdminDashboardComp/AdminAuctionProducts/AddNewAuctionProduct.jsx";
import AllAuctionsProducts from "./Component/AdminDashboardComp/AdminAuctionProducts/AllAuctionsProduct.jsx";
import AuctionsProductOrder from "./Component/AdminDashboardComp/AdminAuctionProducts/AuctionsProductOrders.jsx";
import AddNewWholeSaleProduct from "./Component/AdminDashboardComp/AdminWholeSaleProduct/AddWholeSalesProduct.jsx";
import AllWholeSaleProducts from "./Component/AdminDashboardComp/AdminWholeSaleProduct/AllAuctionProduct.jsx";
import SellerWholeSaleProducts from "./Component/AdminDashboardComp/AdminWholeSaleProduct/SellerWholeSaleProduct.jsx";
import AdminCreateHeader from "./Component/AdminDashboardComp/AdminWebsiteSetup/AdminCreateHeader.jsx";
import DigitalProducts from "./Component/AdminDashboardComp/AdminAddProduct/DigitalProducts.jsx";
import AddNewDigitalProducts from "./Component/AdminDashboardComp/AdminAddProduct/AddNewDigitalProducts.jsx";
import BulkImport from "./Component/AdminDashboardComp/AdminAddProduct/BulkImport.jsx";
import Category from "./Component/AdminDashboardComp/AdminAddProduct/Category.jsx";
import AddNewCategory from "./Component/AdminDashboardComp/AdminAddProduct/AddNewCategory.jsx";
import CategoryBasedDiscount from "./Component/AdminDashboardComp/AdminAddProduct/CategoryBasedDiscount.jsx";
import Attribute from "./Component/AdminDashboardComp/AdminAddProduct/Attribute.jsx";
import Color from "./Component/AdminDashboardComp/AdminAddProduct/Color.jsx";
import Warranties from "./Component/AdminDashboardComp/AdminAddProduct/Warranties.jsx";
import SizeChart from "./Component/AdminDashboardComp/AdminAddProduct/SizeChart.jsx";
import AddNewSizeChart from "./Component/AdminDashboardComp/AdminAddProduct/AddNewSizeChart.jsx";
import MeasurementPoints from "./Component/AdminDashboardComp/AdminAddProduct/MeasuremnetPoints.jsx";
import PhysicalProduct from "./Component/AdminDashboardComp/AdminAddProduct/PhysicalProduct.jsx";
import POSManager from "./Component/AdminDashboardComp/AdminPOSSystem/POSManager.jsx";
import POSConfiguration from "./Component/AdminDashboardComp/AdminPOSSystem/POSConfiguration.jsx";
import CyberSecurePayment from "./Component/AdminDashboardComp/Admin PaymentMethods/CyberSecurePayment.jsx";
import AsianPaymentGateways from "./Component/AdminDashboardComp/Admin PaymentMethods/AsianPaymentGateways.jsx";
import ManuallPaymentMethods from "./Component/AdminDashboardComp/Admin PaymentMethods/ManualPayment/ManualPaymentMethods.jsx";
import AddNewManualPayment from "./Component/AdminDashboardComp/Admin PaymentMethods/ManualPayment/AddNewManualPayment.jsx";
import OfflinePaymentOrders from "./Component/AdminDashboardComp/Admin PaymentMethods/OflinePaymentOrders.jsx";
import OfflineWallet from "./Component/AdminDashboardComp/Admin PaymentMethods/OfflineWallet.jsx";
import OfflineCustomerPackage from "./Component/AdminDashboardComp/Admin PaymentMethods/OfflineCustomerPackage.jsx";
import OfflineSellerPackage from "./Component/AdminDashboardComp/Admin PaymentMethods/OfflineSellerPackage.jsx";
import AllBlogPost from "./Component/AdminDashboardComp/AdminBlogSystem.jsx/AllBlogPost.jsx";
import BlogCategories from "./Component/AdminDashboardComp/AdminBlogSystem.jsx/BlogCategories.jsx";
import AddNewBlog from "./Component/AdminDashboardComp/AdminBlogSystem.jsx/AddNewBlog.jsx";
import AddBlogCategory from "./Component/AdminDashboardComp/AdminBlogSystem.jsx/AddBlogCategory.jsx";
import FetureActivation from "./Component/AdminDashboardComp/AdminSetupComgfig/FetureActivation.jsx";
import Languages from "./Component/AdminDashboardComp/AdminSetupComgfig/Languages.jsx";
import Currency from "./Component/AdminDashboardComp/AdminSetupComgfig/Currency.jsx";
import GSTTax from "./Component/AdminDashboardComp/AdminSetupComgfig/GST&Tax.jsx";
import AllPickupPoints from "./Component/AdminDashboardComp/AdminSetupComgfig/AllPickupPoints.jsx";
import Brand from "./Component/AdminDashboardComp/AdminAddProduct/Brand.jsx";
import AddNewBrand from "./Component/AdminDashboardComp/AdminAddProduct/AddNewBrand.jsx";
import AdminUserList from "./Component/AdminDashboardComp/AdminUserList.jsx";
import AttributeValue from "./Component/AdminDashboardComp/AdminAddProduct/AttributeValue.jsx";
import Loader from "./Component/Loader.jsx";
import Toast from "./Component/Toast.jsx";

const Landing = React.lazy(() => import("./Component/Landing.jsx"));
const SmartPhones = React.lazy(() =>
  import("./Component/MenuPage/SmartPhones.jsx")
);
const App = () => {
  return (
    <Layout>
      <Toast />
      <Loader />
      <DelayedSuspense delay={3000}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/smartphones" element={<SmartPhones />} />

          {/* <Route path="/" element={<Landing />} /> */}
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/saved-address" element={<SavedAddress />} />
          <Route path="/order" element={<OrderSummary />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/user-dashboard" element={<Dashboard />} />
          <Route path="/hot-deals" element={<HotDeals />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/laptop" element={<Laptop />} />
          {/* <Route path="/smartphones" element={<SmartPhones />} /> */}
          <Route path="/cameras" element={<Cameras />} />
          <Route path="/accessories" element={<Accessories />} />
          <Route path="/order-summary" element={<OrderBuy />} />

          {/*start admin Routes */}


{/* <Route element={<AdminPrivateRoute />}>
    <Route path="/admin" element={<AdminLayout />}>
      <Route path="dashboard" element={<AdminDashboard />} />

    </Route>
  </Route> */}


          <Route path="/admin" element={<AdminRegister />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            {/* products */}
            <Route path="user-list" element={<AdminUserList />} />
            <Route path="products/create" element={<CreateProduct />} />
            <Route path="products/upload-list" element={<UploadFile />} />
            <Route path="products/list" element={<ProductList />} />
            <Route
              path="products/digital-products"
              element={<DigitalProducts />}
            />
            <Route
              path="products/add-new-digital-products"
              element={<AddNewDigitalProducts />}
            />
            <Route path="products/bulk-import" element={<BulkImport />} />
            <Route path="products/category" element={<Category />} />
            <Route
              path="products/add-new-category"
              element={<AddNewCategory />}
            />
            <Route path="products/brand" element={<Brand />} />
            <Route path="products/add-new-brand" element={<AddNewBrand />} />
            <Route
              path="products/category-based-discount"
              element={<CategoryBasedDiscount />}
            />
            <Route path="products/attribute" element={<Attribute />} />
            <Route
              path="/admin/products/attribute/:id"
              element={<AttributeValue />}
            />
            <Route path="products/color" element={<Color />} />
            <Route path="products/warranties" element={<Warranties />} />
            <Route
              path="products/product-reviews"
              element={<ProductReviews />}
            />
            <Route path="products/size-chart" element={<SizeChart />} />
            <Route
              path="products/add-new-size-chart"
              element={<AddNewSizeChart />}
            />
            <Route
              path="products/measurement-points"
              element={<MeasurementPoints />}
            />
            <Route
              path="products/physical-product"
              element={<PhysicalProduct />}
            />
            <Route path="POS-System/POS-manager" element={<POSManager />} />
            <Route
              path="POS-System/POS-configuration"
              element={<POSConfiguration />}
            />

            {/* order  */}
            <Route path="orders/sales-order" element={<SalesOrder />} />
            <Route path="orders/shippment" element={<ShippingOrder />} />
            <Route path="orders/delivered" element={<Delivered />} />
            <Route path="orders/product-queries" element={<ProductQueries />} />
            <Route path="orders/product-reviews" element={<ProductReviews />} />
            {/* Refunds */}
            <Route path="refunds/request" element={<RefundRequest />} />
            <Route path="refunds/approved" element={<ApprovedRefund />} />
            <Route path="refunds/reject" element={<RejectRefund />} />
            <Route
              path="refunds/configuration"
              element={<RefundConfiguration />}
            />
            {/* Delivery Boy */}
            <Route path="deliveryBoys/create" element={<AddDeliveryBoy />} />
            <Route path="deliveryBoys/all" element={<ListDeliveryBoy />} />
            <Route
              path="deliveryBoys/payment-histories"
              element={<PaymentHistories />}
            />
            <Route
              path="deliveryBoys/collected-histories"
              element={<CollectedHistories />}
            />
            <Route
              path="deliveryBoys/cancel-request"
              element={<CancelRequest />}
            />
            <Route
              path="deliveryBoys/configuration"
              element={<Configuration />}
            />
            {/* PaymentMethods */}
            <Route
              path="payment-gateways/payment-methods"
              element={<PaymentMethods />}
            />
            <Route
              path="payment-gateways/cybersource-payment-gateways"
              element={<CyberSecurePayment />}
            />
            <Route
              path="payment-gateways/asian-payment-gateways"
              element={<AsianPaymentGateways />}
            />
            <Route
              path="payment-gateways/manual-payment-method"
              element={<ManuallPaymentMethods />}
            />
            <Route
              path="payment-gateways/add-new-manual-payment-method"
              element={<AddNewManualPayment />}
            />
            <Route
              path="payment-gateways/offline-payment-orders"
              element={<OfflinePaymentOrders />}
            />
            <Route
              path="payment-gateways/offline-wallet"
              element={<OfflineWallet />}
            />
            <Route
              path="payment-gateways/offline-customer-package-payment"
              element={<OfflineCustomerPackage />}
            />
            <Route
              path="payment-gateways/offline-seller-package-payment"
              element={<OfflineSellerPackage />}
            />

            {/* Blog System */}
            <Route path="blog-system/all-blog-post" element={<AllBlogPost />} />
            <Route path="blog-system/categories" element={<BlogCategories />} />
            <Route path="blog-system/add-new-blog" element={<AddNewBlog />} />
            <Route
              path="blog-system/add-blog-category"
              element={<AddBlogCategory />}
            />

            {/* affiliate System */}
            <Route path="affiliate/register-form" element={<RegisterForm />} />
            <Route
              path="affiliate/configurations"
              element={<AffiliateConfiguration />}
            />
            <Route path="affiliate/users" element={<AffiliateUser />} />
            <Route path="affiliate/referral-users" element={<ReferralUser />} />
            <Route
              path="affiliate/withdraw-request"
              element={<WithDrawRequest />}
            />
            <Route path="affiliate/logs" element={<AffiliateLogs />} />
            {/* Customers  */}
            <Route
              path="customers/customers-list"
              element={<CustomersList />}
            />
            <Route
              path="customers/classified-packages"
              element={<ClassifiedPackages />}
            />
            <Route
              path="customers/classified-product"
              element={<ClassifiedProduct />}
            />
            {/* ClubPointConfiguration */}
            <Route
              path="club-point-system/configurations"
              element={<ClubPointConfiguration />}
            />
            <Route
              path="club-point-system/set-product-point"
              element={<SetProductPoint />}
            />
            <Route
              path="club-point-system/user-points"
              element={<UsersPoints />}
            />
            {/* Staff */}
            <Route path="staff/all" element={<AllStaff />} />
            <Route path="staff/permissions" element={<StaffPermissions />} />
            {/* Notes */}
            <Route path="notes/add" element={<AddNewNotes />} />
            <Route path="notes/list" element={<NoteList />} />
            {/* auction-Product */}
            <Route
              path="auctionProduct/add-new-auction-Product"
              element={<AddNewAuctionProduct />}
            />
            <Route
              path="auctionProduct/all-auctions-products"
              element={<AllAuctionsProducts />}
            />
            <Route
              path="auctionProduct/auctions-products-orders"
              element={<AuctionsProductOrder />}
            />
            {/* WholeSalees-Product */}
            <Route
              path="wholeSaleProduct/add-new-wholesale-Product"
              element={<AddNewWholeSaleProduct />}
            />
            <Route
              path="wholeSaleProduct/all-wholesale-products"
              element={<AllWholeSaleProducts />}
            />
            <Route
              path="wholeSaleProduct/seller-wholesale-products"
              element={<SellerWholeSaleProducts />}
            />
            {/* Website setup */}
            <Route
              path="websiteSetups/headers"
              element={<AdminCreateHeader />}
            />
            <Route path="coupon/create" element={<AdminCoupon />} />
            <Route path="coupon/coupon-list" element={<CouponList />} />
            {/* SetUps & Configurations */}
            <Route
              path="setup-configuration/feature-activation"
              element={<FetureActivation />}
            />
            <Route
              path="setup-configuration/languages"
              element={<Languages />}
            />
            <Route path="setup-configuration/currency" element={<Currency />} />
            <Route path="setup-configuration/gst-tax" element={<GSTTax />} />
            <Route
              path="setup-configuration/all-pick-up-points"
              element={<AllPickupPoints />}
            />

            <Route path="transactions" element={<AdminTransactionTable />} />

            {/*<Route path="analytics" element={<AdminAnalytics />} />
               <Route path="settings" element={<AdminSettings />} />*/}
          </Route>

          {/*end admin Routes */}

          <Route element={<ProtectedRoute />}>
            <Route path="/user-dashboard" element={<Dashboard />} />

            {/* <Route path="/admin-dashboard" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
          </Route> */}
          </Route>
        </Routes>
      </DelayedSuspense>
    </Layout>
  );
};

export default App;
