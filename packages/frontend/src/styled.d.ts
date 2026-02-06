import 'styled-components';
import { WooviTheme } from './theme/wooviTheme';

declare module 'styled-components' {
  // eslint-disable-next-line @typescript-eslint/no-empty-interface
  export interface DefaultTheme extends WooviTheme {}
}
