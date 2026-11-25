import { Manrope } from 'next/font/google';
import { ReduxProvider } from '@/store/provider';
import MainTemplate from '@/components/frontendcomponents/template/MainTemplate';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--manrope',
  weight: ['400', '500', '600', '700'], // Optional for variable font, or choose specific weights
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={manrope.variable} cz-shortcut-listen="true">
        <ReduxProvider>
          <MainTemplate>
            {children}
          </MainTemplate> 
        </ReduxProvider>
      </body>
    </html>
  );
}