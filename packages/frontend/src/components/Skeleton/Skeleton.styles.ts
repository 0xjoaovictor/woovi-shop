import styled, { keyframes } from 'styled-components';

const shimmer = keyframes`
  0% {
    background-position: -400px 0;
  }
  100% {
    background-position: 400px 0;
  }
`;

export const SkeletonBase = styled.div`
  background: #e0e0e0;
  background-image: linear-gradient(
    90deg,
    #e0e0e0 0px,
    #f0f0f0 40px,
    #e0e0e0 80px
  );
  background-size: 800px 100%;
  animation: ${shimmer} 1.5s infinite linear;
  border-radius: 4px;
`;

// Product List Skeleton

export const SkeletonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

export const SkeletonCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

export const SkeletonImage = styled(SkeletonBase)`
  width: 100%;
  height: 200px;
  border-radius: 8px;
  margin-bottom: 1rem;
`;

export const SkeletonTitle = styled(SkeletonBase)`
  width: 60%;
  height: 1.2rem;
  margin-bottom: 0.5rem;
`;

export const SkeletonDescriptionLine = styled(SkeletonBase)<{ width?: string }>`
  width: ${(props) => props.width || '90%'};
  height: 0.9rem;
  margin-bottom: 0.4rem;
`;

export const SkeletonPrice = styled(SkeletonBase)`
  width: 30%;
  height: 1.5rem;
  margin-bottom: 0.5rem;
  margin-top: 0.6rem;
`;

export const SkeletonStock = styled(SkeletonBase)`
  width: 40%;
  height: 0.9rem;
`;

export const SkeletonButton = styled(SkeletonBase)`
  width: 100%;
  height: 42px;
  border-radius: 8px;
  margin-top: 1rem;
`;

// Checkout Skeleton

export const CheckoutContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const CheckoutSection = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

export const SkeletonHeading = styled(SkeletonBase)`
  width: 50%;
  height: 1.5rem;
  margin-bottom: 1.5rem;
`;

export const SkeletonOrderItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
  border-bottom: 1px solid #eee;

  &:last-child {
    border-bottom: none;
  }
`;

export const SkeletonItemInfo = styled.div`
  flex: 1;
`;

export const SkeletonItemName = styled(SkeletonBase)`
  width: 60%;
  height: 1rem;
  margin-bottom: 0.4rem;
`;

export const SkeletonItemQuantity = styled(SkeletonBase)`
  width: 30%;
  height: 0.8rem;
`;

export const SkeletonItemPrice = styled(SkeletonBase)`
  width: 60px;
  height: 1rem;
`;

export const SkeletonTotalSection = styled.div`
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 2px solid #eee;
`;

export const SkeletonTotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

export const SkeletonTotalLabel = styled(SkeletonBase)<{ width?: string }>`
  width: ${(props) => props.width || '60px'};
  height: 1rem;
`;

export const SkeletonTotalValue = styled(SkeletonBase)<{ width?: string }>`
  width: ${(props) => props.width || '80px'};
  height: 1rem;
`;

export const SkeletonPaymentInfoCard = styled.div`
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
`;

export const SkeletonPaymentInfoTitle = styled(SkeletonBase)`
  width: 70%;
  height: 1.1rem;
  margin-bottom: 1rem;
`;

export const SkeletonPaymentInfoItem = styled(SkeletonBase)<{ width?: string }>`
  width: ${(props) => props.width || '80%'};
  height: 0.9rem;
  margin-bottom: 0.6rem;
`;

// Product List Page Skeleton (full page wrapper)

export const ProductListPageContainer = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

export const SkeletonPageTitle = styled(SkeletonBase)`
  width: 200px;
  height: 2rem;
  margin-bottom: 0;
`;

// Product Detail Skeleton

export const DetailContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

export const SkeletonBackButton = styled(SkeletonBase)`
  width: 140px;
  height: 38px;
  border-radius: 8px;
  margin-bottom: 2rem;
`;

export const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const SkeletonDetailImage = styled(SkeletonBase)`
  width: 100%;
  aspect-ratio: 1;
  border-radius: 12px;
`;

export const DetailInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const SkeletonCategory = styled(SkeletonBase)`
  width: 80px;
  height: 28px;
  border-radius: 20px;
`;

export const SkeletonProductName = styled(SkeletonBase)`
  width: 80%;
  height: 2rem;
`;

export const SkeletonDetailDescription = styled(SkeletonBase)<{ width?: string }>`
  width: ${(props) => props.width || '100%'};
  height: 1rem;
  margin-bottom: 0.3rem;
`;

export const SkeletonPriceSection = styled.div`
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 12px;
`;

export const SkeletonPriceLine = styled(SkeletonBase)`
  width: 40%;
  height: 2.5rem;
  margin-bottom: 0.5rem;
`;

export const SkeletonPriceLabel = styled(SkeletonBase)`
  width: 30%;
  height: 0.9rem;
`;

export const SkeletonStockInfo = styled(SkeletonBase)`
  width: 100%;
  height: 44px;
  border-radius: 8px;
`;

export const SkeletonQuantityRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const SkeletonQuantityLabel = styled(SkeletonBase)`
  width: 70px;
  height: 1rem;
`;

export const SkeletonQuantityControl = styled(SkeletonBase)`
  width: 140px;
  height: 40px;
  border-radius: 8px;
`;

export const SkeletonSubtotal = styled(SkeletonBase)`
  width: 100px;
  height: 0.9rem;
`;

export const SkeletonAddToCart = styled(SkeletonBase)`
  width: 100%;
  height: 48px;
  border-radius: 8px;
`;

export const SkeletonButtonGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
`;

export const SkeletonActionButton = styled(SkeletonBase)`
  height: 48px;
  border-radius: 8px;
`;

export const SkeletonSpecsSection = styled.div`
  margin-top: 3rem;
  padding: 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

export const SkeletonSpecsTitle = styled(SkeletonBase)`
  width: 220px;
  height: 1.5rem;
  margin-bottom: 1.5rem;
`;

export const SkeletonSpecsGrid = styled.div`
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 1rem;
`;

export const SkeletonSpecLabel = styled(SkeletonBase)<{ width?: string }>`
  width: ${(props) => props.width || '60%'};
  height: 1rem;
`;

export const SkeletonSpecValue = styled(SkeletonBase)<{ width?: string }>`
  width: ${(props) => props.width || '40%'};
  height: 1rem;
`;

// Admin Dashboard Skeleton

export const AdminContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
`;

export const AdminHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

export const SkeletonAdminTitle = styled(SkeletonBase)`
  width: 200px;
  height: 2rem;
`;

export const SkeletonAdminButton = styled(SkeletonBase)`
  width: 120px;
  height: 42px;
  border-radius: 8px;
`;

export const AdminStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const SkeletonStatCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

export const SkeletonStatLabel = styled(SkeletonBase)`
  width: 70%;
  height: 0.9rem;
  margin-bottom: 0.5rem;
`;

export const SkeletonStatValue = styled(SkeletonBase)`
  width: 50%;
  height: 2rem;
`;

export const AdminTabContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  border-bottom: 2px solid #e0e0e0;
  padding-bottom: 0;
`;

export const SkeletonTab = styled(SkeletonBase)`
  width: 100px;
  height: 1rem;
  margin-bottom: 1rem;
`;

export const SkeletonTableContainer = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

export const SkeletonTableHeader = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr;
  gap: 1rem;
  padding: 1rem;
  background: #f8f9fa;
`;

export const SkeletonTableHeaderCell = styled(SkeletonBase)<{ width?: string }>`
  width: ${(props) => props.width || '80%'};
  height: 1rem;
`;

export const SkeletonTableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid #f0f0f0;
`;

export const SkeletonTableCell = styled(SkeletonBase)<{ width?: string }>`
  width: ${(props) => props.width || '70%'};
  height: 1rem;
`;

// Login Skeleton

export const LoginContainer = styled.div`
  max-width: 900px;
  margin: 80px auto;
  padding: 2rem;
`;

export const LoginFormSkeleton = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
`;

export const SkeletonLoginTitle = styled(SkeletonBase)`
  width: 60%;
  height: 2rem;
  margin: 0 auto 2rem;
`;

export const SkeletonInfoBox = styled(SkeletonBase)`
  width: 100%;
  height: 80px;
  border-radius: 8px;
  margin-bottom: 1.5rem;
`;

export const SkeletonFormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

export const SkeletonLabel = styled(SkeletonBase)`
  width: 60px;
  height: 1rem;
  margin-bottom: 0.5rem;
`;

export const SkeletonInput = styled(SkeletonBase)`
  width: 100%;
  height: 44px;
  border-radius: 8px;
`;

export const SkeletonLoginButton = styled(SkeletonBase)`
  width: 100%;
  height: 48px;
  border-radius: 8px;
`;

export const SkeletonLinkText = styled(SkeletonBase)`
  width: 50%;
  height: 1rem;
  margin: 1.5rem auto 0;
`;

// Register Skeleton

export const SkeletonLogo = styled(SkeletonBase)`
  width: 50%;
  height: 2.5rem;
  margin: 0 auto 0.5rem;
`;

export const SkeletonSubtitle = styled(SkeletonBase)`
  width: 40%;
  height: 1rem;
  margin: 0 auto 2rem;
`;

// Orders Skeleton

export const OrdersContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

export const SkeletonOrdersTitle = styled(SkeletonBase)`
  width: 150px;
  height: 2rem;
  margin-bottom: 2rem;
`;

export const OrdersGridSkeleton = styled.div`
  display: grid;
  gap: 1.5rem;
`;

export const OrderCardSkeleton = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

export const OrderHeaderSkeleton = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #f5f5f5;
`;

export const SkeletonOrderNumber = styled(SkeletonBase)`
  width: 180px;
  height: 1.1rem;
  margin-bottom: 0.5rem;
`;

export const SkeletonOrderDate = styled(SkeletonBase)`
  width: 220px;
  height: 0.9rem;
`;

export const SkeletonStatusBadge = styled(SkeletonBase)`
  width: 120px;
  height: 32px;
  border-radius: 20px;
`;

export const OrderItemsSkeleton = styled.div`
  margin: 1rem 0;
`;

export const SkeletonItemRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;

  &:not(:last-child) {
    border-bottom: 1px solid #f0f0f0;
  }
`;

export const SkeletonOrderItemName = styled(SkeletonBase)`
  width: 40%;
  height: 1rem;
`;

export const SkeletonOrderItemQuantity = styled(SkeletonBase)`
  width: 30px;
  height: 1rem;
`;

export const SkeletonItemPriceLine = styled(SkeletonBase)`
  width: 80px;
  height: 1rem;
`;

export const OrderFooterSkeleton = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 2px solid #f5f5f5;
`;

export const SkeletonTotalAmount = styled(SkeletonBase)`
  width: 150px;
  height: 1.2rem;
`;
