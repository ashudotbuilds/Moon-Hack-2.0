import NotFound from "@/components/not-found/NotFound.jsx";

export default function NotFoundPage() {
  return (
    <main className="h-[100svh] w-screen bg-[#0b0e13]">
      <NotFound
        code="404"
        title="Signal lost"
        message="This orbit doesn't exist or has drifted out of range."
        homeHref="/"
        homeLabel="Back to MoonHack"
        accent="#f07c2e"
        theme="dark"
        fontFamily="'Archivo', 'Bricolage Grotesque', sans-serif"
        fontWeight={600}
        className="h-full w-full"
        secondary={
          <a
            href="/#register"
            className="inline-flex h-[34px] items-center rounded-full border border-[#f2ede4]/15 px-[15px] text-[13px] leading-none font-normal text-[#f2ede4]/85 no-underline transition-colors hover:border-[#f07c2e]/60 hover:text-[#f2ede4]"
          >
            Register Squad
          </a>
        }
      />
    </main>
  );
}
