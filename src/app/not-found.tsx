import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="t-label text-gray-text">404</p>
      <h1 className="t-h1 mt-3">No encontramos esta página.</h1>
      <p className="mt-3 text-gray-text">Puede que el auto ya se haya vendido.</p>
      <Link href="/autos" className="btn btn-dark mt-8">Ver el stock disponible</Link>
    </div>
  );
}
