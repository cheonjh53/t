"use client"

export function MeshGradient() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[#f0f2f5]" />
      <div
        className="absolute top-[-20%] left-[-10%] h-[600px] w-[600px] rounded-full bg-[#c8d6f0] opacity-60 blur-[100px] animate-mesh-slow"
      />
      <div
        className="absolute top-[20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-[#b8d4e3] opacity-50 blur-[100px] animate-mesh-slower"
      />
      <div
        className="absolute bottom-[-10%] left-[30%] h-[550px] w-[550px] rounded-full bg-[#d4c8e8] opacity-40 blur-[100px] animate-mesh-slowest"
      />
      <div
        className="absolute top-[50%] left-[50%] h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e8d4c8] opacity-30 blur-[100px] animate-mesh-slow"
      />
    </div>
  )
}
