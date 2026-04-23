import { Html, Head, Main, NextScript } from 'next/document'

export default function Document(){
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="Jatin Sharma — Senior Software Engineer. Backend, Cloud, and Architecture. Built with Next.js" />
        <meta name="theme-color" content="#0f1115" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
