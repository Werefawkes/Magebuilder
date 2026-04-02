export default function Button({clickCallback, children }) {
	return (
		<button className="border rounded-sm border-black py-1 px-2 m-1 cursor-pointer bg-slate-700 hover:bg-slate-600" onClick={clickCallback}>
			{children}
		</button>
	)
}