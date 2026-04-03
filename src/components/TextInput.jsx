export default function TextInput({ data, path, callback, children }) {
	var text = data[path]
	if (text === undefined) {
		text = ""
	}

	return (
	<div className="flex"> 
		<label htmlFor={path} className="align-middle">{children}</label>
		<input 
			className="bg-slate-600 border-2 border-slate-900 rounded-sm px-1 m-1 flex-auto min-w-0" 
			value={text}
			id={path}
			type="text"
			onChange={e => callback(path, e.target.value)}
		/>
	</div>
	)
}