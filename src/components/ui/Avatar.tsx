import Image from "next/image";

const sizes = { sm: { px: 36, look: "size-9 text-base" }, lg: { px: 96, look: "size-24 text-4xl" } };

/** A round photo, or the first letter of the name when there is no photo. The name is always written next to it. */
export function Avatar({ name, photo, size = "sm" }: { name: string; photo?: string | null; size?: keyof typeof sizes }) {
  const { px, look } = sizes[size];
  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand font-bold text-white ${look}`}>
      {photo ? <Image src={photo} alt="" width={px} height={px} unoptimized className="size-full object-cover" /> : [...name.trim()][0]?.toLocaleUpperCase()}
    </span>
  );
}
