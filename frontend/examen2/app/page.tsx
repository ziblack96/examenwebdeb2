import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex flex-cols items-center">
        <Link href="/ProductoMarca">
          <button className="bg-blue-500 rounded-lg w-full ">
            ProductoMarca
          </button>
        </Link>
        <Link href="/ValorPromedio">
          <button className="bg-blue-500 rounded-lg w-full ">
            ValorPromedio
          </button>
        </Link>
      </div>
    </div>
  );
}
