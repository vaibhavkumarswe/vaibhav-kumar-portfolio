function BackgroundAnimation() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Optional subtle noise texture overlay (see section 3) */}
      <div className="pointer-events-none absolute inset-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: 'url(/noise.svg)' }} />

      <div className="absolute inset-0">
        {/* Blob Base Styles */}
        {/* Tip: Use will-change for smoother transforms on heavy layers */}
        {/* Blob 1 */}
        <div
          className="
            absolute top-1/4 left-[18%]
            w-[28rem] h-[28rem]
            bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500
            rounded-[50%]
            mix-blend-multiply
            blur-xl2
            opacity-30
            will-change-transform
            animate-blobMorph
          "
          style={{
            animationDelay: "0s",
            transform: "translate3d(0,0,0)",
          }}
        >
          <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-r from-pink-400/40 to-purple-400/40 bg-200 animate-gradientShift" />
        </div>

        {/* Blob 2 */}
        <div
          className="
            absolute top-[30%] right-[16%]
            w-[34rem] h-[34rem]
            bg-gradient-to-r from-blue-500 via-cyan-500 to-emerald-500
            rounded-[50%]
            mix-blend-multiply
            blur-xl3
            opacity-25
            will-change-transform
            animate-blobMorph
          "
          style={{ animationDelay: "1.5s" }}
        >
          <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-r from-blue-400/40 to-emerald-400/40 bg-200 animate-gradientShift" />
        </div>

        {/* Blob 3 */}
        <div
          className="
            absolute bottom-[18%] left-[35%]
            w-[30rem] h-[30rem]
            bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500
            rounded-[50%]
            mix-blend-multiply
            blur-xl2
            opacity-25
            will-change-transform
            animate-blobMorph
          "
          style={{ animationDelay: "3s" }}
        >
          <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-r from-amber-300/40 to-orange-300/40 bg-200 animate-gradientShift" />
        </div>

        {/* Blob 4 (largest, slow rotate + glow pulse) */}
        <div
          className="
            absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
            w-[40rem] h-[40rem]
            bg-gradient-to-br from-rose-500 via-red-500 to-pink-500
            rounded-[50%]
            mix-blend-multiply
            blur-xl3
            opacity-20
            will-change-transform
            animate-blobMorph
          "
          style={{ animationDelay: "4.5s" }}
        >
          <div className="absolute inset-0 rounded-[inherit] animate-slowRotate" />
          <div className="absolute inset-0 rounded-[inherit] animate-glowPulse" />
        </div>

        {/* Subtle parallax drift wrappers */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0 animate-blobDrift"
            style={{ animationDelay: "0s" }}
          />
          <div
            className="absolute inset-0 animate-blobDrift"
            style={{ animationDelay: "2s", animationDuration: "12s" }}
          />
          <div
            className="absolute inset-0 animate-blobDrift"
            style={{ animationDelay: "4s", animationDuration: "16s" }}
          />
        </div>
      </div>
    </div>
  );
}

export default BackgroundAnimation;
