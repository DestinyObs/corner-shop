import { headline } from './headline'

const goods = [
  ['Bread', '₦1,200', <><path d="M14 40c-6-3-7-20 8-20h36c15 0 14 17 8 20v24H14z" fill="#c9792b" /><path d="M20 40c-4-3-4-14 5-14h30c9 0 9 11 5 14v18H20z" fill="#f0bd72" /></>],
  ['Milk', '₦1,500', <><path d="M26 28 34 14h16l8 14v40H26z" fill="#fff" /><path d="M26 40h32v16H26z" fill="#1f5fbf" /><path d="M34 14h16v-5H34z" fill="#1f5fbf" /></>],
  ['Eggs', '₦2,400', <><ellipse cx="26" cy="44" rx="11" ry="15" fill="#e9b48a" /><ellipse cx="56" cy="44" rx="11" ry="15" fill="#e9b48a" /><ellipse cx="41" cy="42" rx="12" ry="16" fill="#f6d3b3" /><path d="M8 50h66l-6 18H14z" fill="#6d7f8c" /></>],
  ['Tomatoes', '₦900', <><circle cx="28" cy="48" r="17" fill="#d8321f" /><circle cx="55" cy="50" r="16" fill="#ef4a33" /><path d="m28 34-8-5 8 1 2-7 2 7 8-1-8 5zM55 37l-7-4 7 1 2-6 2 6 7-1-8 4z" fill="#1d7a3e" /></>],
]

export default function Page() {
  return (
    <main>
      <div className="awning" aria-hidden="true" />
      <header>
        <p className="name">Corner Shop</p>
        <h1>{headline}</h1>
        <p className="hours">Open today, 7am to 9pm</p>
      </header>
      <ul className="shelf">
        {goods.map(([name, price, art]) => (
          <li key={name}>
            <svg viewBox="0 0 82 72" aria-hidden="true">{art}</svg>
            <span>{name}</span><b>{price}</b>
          </li>
        ))}
      </ul>
    </main>
  )
}
