import Image from "next/image";

export default function Home() {
  return (
    <div className="">
     <Image src={"/logo.svg"} alt="Logo" width={50} height={50} />
     <p className="text-xl font-semibold">NewTube</p>
    </div>
  );
}
