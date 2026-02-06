import {
  SkeletonGrid,
  SkeletonCard,
  SkeletonImage,
  SkeletonTitle,
  SkeletonDescriptionLine,
  SkeletonPrice,
  SkeletonStock,
  SkeletonButton,
  CheckoutContainer,
  CheckoutSection,
  SkeletonHeading,
  SkeletonOrderItem,
  SkeletonItemInfo,
  SkeletonItemName,
  SkeletonItemQuantity,
  SkeletonItemPrice,
  SkeletonTotalSection,
  SkeletonTotalRow,
  SkeletonTotalLabel,
  SkeletonTotalValue,
  SkeletonPaymentInfoCard,
  SkeletonPaymentInfoTitle,
  SkeletonPaymentInfoItem,
  ProductListPageContainer,
  SkeletonPageTitle,
  DetailContainer,
  SkeletonBackButton,
  DetailGrid,
  SkeletonDetailImage,
  DetailInfo,
  SkeletonCategory,
  SkeletonProductName,
  SkeletonDetailDescription,
  SkeletonPriceSection,
  SkeletonPriceLine,
  SkeletonPriceLabel,
  SkeletonStockInfo,
  SkeletonQuantityRow,
  SkeletonQuantityLabel,
  SkeletonQuantityControl,
  SkeletonSubtotal,
  SkeletonAddToCart,
  SkeletonButtonGroup,
  SkeletonActionButton,
  SkeletonSpecsSection,
  SkeletonSpecsTitle,
  SkeletonSpecsGrid,
  SkeletonSpecLabel,
  SkeletonSpecValue,
  AdminContainer,
  AdminHeader,
  SkeletonAdminTitle,
  SkeletonAdminButton,
  AdminStatsGrid,
  SkeletonStatCard,
  SkeletonStatLabel,
  SkeletonStatValue,
  AdminTabContainer,
  SkeletonTab,
  SkeletonTableContainer,
  SkeletonTableHeader,
  SkeletonTableHeaderCell,
  SkeletonTableRow,
  SkeletonTableCell,
  LoginContainer,
  LoginFormSkeleton,
  SkeletonLoginTitle,
  SkeletonInfoBox,
  SkeletonFormGroup,
  SkeletonLabel,
  SkeletonInput,
  SkeletonLoginButton,
  SkeletonLinkText,
  SkeletonLogo,
  SkeletonSubtitle,
  OrdersContainer,
  SkeletonOrdersTitle,
  OrdersGridSkeleton,
  OrderCardSkeleton,
  OrderHeaderSkeleton,
  SkeletonOrderNumber,
  SkeletonOrderDate,
  SkeletonStatusBadge,
  OrderItemsSkeleton,
  SkeletonItemRow,
  SkeletonOrderItemName,
  SkeletonOrderItemQuantity,
  SkeletonItemPriceLine,
  OrderFooterSkeleton,
  SkeletonTotalAmount,
} from './Skeleton.styles';

const SKELETON_CARD_COUNT = 6;
const SKELETON_ORDER_ITEM_COUNT = 3;

function ProductCardSkeleton() {
  return (
    <SkeletonCard>
      <SkeletonImage />
      <SkeletonTitle />
      <SkeletonDescriptionLine width="90%" />
      <SkeletonDescriptionLine width="70%" />
      <SkeletonPrice />
      <SkeletonStock />
      <SkeletonButton />
    </SkeletonCard>
  );
}

export function ProductListSkeleton() {
  return (
    <SkeletonGrid>
      {Array.from({ length: SKELETON_CARD_COUNT }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </SkeletonGrid>
  );
}

export function ProductListPageSkeleton() {
  return (
    <ProductListPageContainer>
      <SkeletonPageTitle />
      <SkeletonGrid>
        {Array.from({ length: SKELETON_CARD_COUNT }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </SkeletonGrid>
    </ProductListPageContainer>
  );
}

function OrderItemSkeleton() {
  return (
    <SkeletonOrderItem>
      <SkeletonItemInfo>
        <SkeletonItemName />
        <SkeletonItemQuantity />
      </SkeletonItemInfo>
      <SkeletonItemPrice />
    </SkeletonOrderItem>
  );
}

export function CheckoutSkeleton() {
  return (
    <CheckoutContainer>
      <CheckoutSection>
        <SkeletonHeading />

        {Array.from({ length: SKELETON_ORDER_ITEM_COUNT }, (_, i) => (
          <OrderItemSkeleton key={i} />
        ))}

        <SkeletonTotalSection>
          <SkeletonTotalRow>
            <SkeletonTotalLabel width="60px" />
            <SkeletonTotalValue width="80px" />
          </SkeletonTotalRow>
          <SkeletonTotalRow>
            <SkeletonTotalLabel width="55px" />
            <SkeletonTotalValue width="40px" />
          </SkeletonTotalRow>
          <SkeletonTotalRow>
            <SkeletonTotalLabel width="45px" />
            <SkeletonTotalValue width="90px" />
          </SkeletonTotalRow>
        </SkeletonTotalSection>

        <SkeletonButton />
      </CheckoutSection>

      <CheckoutSection>
        <SkeletonHeading style={{ width: '60%' }} />

        <SkeletonPaymentInfoCard>
          <SkeletonPaymentInfoTitle />
          <SkeletonPaymentInfoItem width="75%" />
          <SkeletonPaymentInfoItem width="55%" />
          <SkeletonPaymentInfoItem width="60%" />
          <SkeletonPaymentInfoItem width="50%" />
        </SkeletonPaymentInfoCard>
      </CheckoutSection>
    </CheckoutContainer>
  );
}

export function ProductDetailSkeleton() {
  return (
    <DetailContainer>
      <SkeletonBackButton />

      <DetailGrid>
        <SkeletonDetailImage />

        <DetailInfo>
          <div>
            <SkeletonCategory />
            <SkeletonProductName style={{ marginTop: '0.8rem' }} />
            <div style={{ marginTop: '0.8rem' }}>
              <SkeletonDetailDescription width="100%" />
              <SkeletonDetailDescription width="95%" />
              <SkeletonDetailDescription width="60%" />
            </div>
          </div>

          <SkeletonPriceSection>
            <SkeletonPriceLine />
            <SkeletonPriceLabel />
          </SkeletonPriceSection>

          <SkeletonStockInfo />

          <div>
            <SkeletonQuantityRow>
              <SkeletonQuantityLabel />
              <SkeletonQuantityControl />
              <SkeletonSubtotal />
            </SkeletonQuantityRow>

            <SkeletonAddToCart style={{ marginTop: '1rem' }} />

            <SkeletonButtonGroup style={{ marginTop: '1rem' }}>
              <SkeletonActionButton />
              <SkeletonActionButton />
            </SkeletonButtonGroup>
          </div>
        </DetailInfo>
      </DetailGrid>

      <SkeletonSpecsSection>
        <SkeletonSpecsTitle />
        <SkeletonSpecsGrid>
          <SkeletonSpecLabel width="40%" />
          <SkeletonSpecValue width="50%" />
          <SkeletonSpecLabel width="55%" />
          <SkeletonSpecValue width="35%" />
          <SkeletonSpecLabel width="35%" />
          <SkeletonSpecValue width="30%" />
          <SkeletonSpecLabel width="40%" />
          <SkeletonSpecValue width="45%" />
          <SkeletonSpecLabel width="30%" />
          <SkeletonSpecValue width="55%" />
        </SkeletonSpecsGrid>
      </SkeletonSpecsSection>
    </DetailContainer>
  );
}

const SKELETON_TABLE_ROW_COUNT = 5;

function StatCardSkeleton() {
  return (
    <SkeletonStatCard>
      <SkeletonStatLabel />
      <SkeletonStatValue />
    </SkeletonStatCard>
  );
}

function TableRowSkeleton() {
  return (
    <SkeletonTableRow>
      <SkeletonTableCell width="80%" />
      <SkeletonTableCell width="60%" />
      <SkeletonTableCell width="50%" />
      <SkeletonTableCell width="40%" />
      <SkeletonTableCell width="70%" />
      <SkeletonTableCell width="90%" />
    </SkeletonTableRow>
  );
}

export function AdminDashboardSkeleton() {
  return (
    <AdminContainer>
      <AdminHeader>
        <SkeletonAdminTitle />
        <SkeletonAdminButton />
      </AdminHeader>

      <AdminStatsGrid>
        {Array.from({ length: 4 }, (_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </AdminStatsGrid>

      <AdminTabContainer>
        <SkeletonTab />
        <SkeletonTab />
        <SkeletonTab />
      </AdminTabContainer>

      <SkeletonTableContainer>
        <SkeletonTableHeader>
          <SkeletonTableHeaderCell width="60%" />
          <SkeletonTableHeaderCell width="70%" />
          <SkeletonTableHeaderCell width="50%" />
          <SkeletonTableHeaderCell width="50%" />
          <SkeletonTableHeaderCell width="60%" />
          <SkeletonTableHeaderCell width="70%" />
        </SkeletonTableHeader>
        {Array.from({ length: SKELETON_TABLE_ROW_COUNT }, (_, i) => (
          <TableRowSkeleton key={i} />
        ))}
      </SkeletonTableContainer>
    </AdminContainer>
  );
}

export function LoginSkeleton() {
  return (
    <LoginContainer>
      <LoginFormSkeleton>
        <SkeletonLoginTitle />
        <SkeletonInfoBox />
        <SkeletonFormGroup>
          <SkeletonLabel />
          <SkeletonInput />
        </SkeletonFormGroup>
        <SkeletonFormGroup>
          <SkeletonLabel />
          <SkeletonInput />
        </SkeletonFormGroup>
        <SkeletonLoginButton />
        <SkeletonLinkText />
      </LoginFormSkeleton>
    </LoginContainer>
  );
}

export function RegisterSkeleton() {
  return (
    <LoginContainer>
      <LoginFormSkeleton>
        <SkeletonLogo />
        <SkeletonSubtitle />
        <SkeletonFormGroup>
          <SkeletonLabel />
          <SkeletonInput />
        </SkeletonFormGroup>
        <SkeletonFormGroup>
          <SkeletonLabel />
          <SkeletonInput />
        </SkeletonFormGroup>
        <SkeletonFormGroup>
          <SkeletonLabel />
          <SkeletonInput />
        </SkeletonFormGroup>
        <SkeletonFormGroup>
          <SkeletonLabel />
          <SkeletonInput />
        </SkeletonFormGroup>
        <SkeletonFormGroup>
          <SkeletonLabel />
          <SkeletonInput />
        </SkeletonFormGroup>
        <SkeletonLoginButton />
        <SkeletonLinkText />
      </LoginFormSkeleton>
    </LoginContainer>
  );
}

const SKELETON_ORDER_CARD_COUNT = 3;
const SKELETON_ITEMS_PER_ORDER = 2;

function OrderCardSkeletonItem() {
  return (
    <OrderCardSkeleton>
      <OrderHeaderSkeleton>
        <div>
          <SkeletonOrderNumber />
          <SkeletonOrderDate />
        </div>
        <SkeletonStatusBadge />
      </OrderHeaderSkeleton>

      <OrderItemsSkeleton>
        {Array.from({ length: SKELETON_ITEMS_PER_ORDER }, (_, i) => (
          <SkeletonItemRow key={i}>
            <SkeletonOrderItemName />
            <SkeletonOrderItemQuantity />
            <SkeletonItemPriceLine />
          </SkeletonItemRow>
        ))}
      </OrderItemsSkeleton>

      <OrderFooterSkeleton>
        <SkeletonTotalAmount />
      </OrderFooterSkeleton>
    </OrderCardSkeleton>
  );
}

export function OrdersSkeleton() {
  return (
    <OrdersContainer>
      <SkeletonOrdersTitle />
      <OrdersGridSkeleton>
        {Array.from({ length: SKELETON_ORDER_CARD_COUNT }, (_, i) => (
          <OrderCardSkeletonItem key={i} />
        ))}
      </OrdersGridSkeleton>
    </OrdersContainer>
  );
}
