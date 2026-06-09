import localFont from "next/font/local";

export const lufga = localFont({
  src: [
    {
      path: "../../../node_modules/@octaviaflow/fonts/fonts/lufga/LufgaRegular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../node_modules/@octaviaflow/fonts/fonts/lufga/LufgaMedium.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../node_modules/@octaviaflow/fonts/fonts/lufga/LufgaSemiBold.woff",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../../node_modules/@octaviaflow/fonts/fonts/lufga/LufgaBold.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-lufga",
  display: "swap",
});
