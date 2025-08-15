function BackgroundAnimation() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Noise Overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10 mix-blend-overlay"
        style={{ backgroundImage: 'url(/noise.svg)' }}
      />

      <div className="absolute inset-0">
        {/* Blob 1 */}
        <div
          className="
            absolute top-[20%] left-[10%]
            w-[clamp(12rem,30vw,28rem)] h-[clamp(12rem,30vw,28rem)]
            bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500
            rounded-full mix-blend-screen
            blur-3xl opacity-40
            animate-floatBlob
          "
          style={{ animationDelay: "0s" }}
        />

        {/* Blob 2 */}
        <div
          className="
            absolute top-[25%] right-[12%]
            w-[clamp(14rem,34vw,34rem)] h-[clamp(14rem,34vw,34rem)]
            bg-gradient-to-r from-blue-500 via-cyan-500 to-emerald-500
            rounded-full mix-blend-screen
            blur-3xl opacity-35
            animate-floatBlob
          "
          style={{ animationDelay: "1.5s", animationDuration: "22s" }}
        />

        {/* Blob 3 */}
        <div
          className="
            absolute bottom-[15%] left-[35%]
            w-[clamp(13rem,30vw,30rem)] h-[clamp(13rem,30vw,30rem)]
            bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500
            rounded-full mix-blend-screen
            blur-3xl opacity-30
            animate-floatBlob
          "
          style={{ animationDelay: "3s", animationDuration: "24s" }}
        />

        {/* Center Glow Blob */}
        {/* <div
          className="
            absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
            w-[clamp(20rem,45vw,40rem)] h-[clamp(20rem,45vw,40rem)]
            bg-gradient-to-br from-rose-500 via-red-500 to-pink-500
            rounded-full mix-blend-screen
            blur-4xl opacity-25
            animate-pulseGlow
          "
          style={{ animationDelay: "4.5s" }}
        /> */}
      </div>
    </div>
  );
}

export default BackgroundAnimation;
