import Image from "next/image";

export function Header() {
  return (
    <header className="flex justify-center items-center py-4 bg-white shadow-sm">
      <Image
        src="/logo.png"
        alt="WealthUp Logo"
        width={140}
        height={40}
        className="object-contain"
        priority
      />
    </header>
  );
}
