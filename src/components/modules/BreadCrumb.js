import Link from "next/link";

export default function Breadcrumbs({ items = [], separator = "/", textClass = '' , secondTextClass='' }) {
  if (!items || items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex list-none p-0">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center">
            {idx < items.length - 1 ? (
              <Link className={`${textClass} cursor-pointer`} href={item.href}>{item.label}</Link>
            ) : (
              <span className={`${secondTextClass} text-neutral-gray-6`}>{item.label}</span>
            )}
            {idx < items.length - 1 && (
              <span className="mx-2 text-neutral-gray-6">{separator}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
