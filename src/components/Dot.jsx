export default function Dot({filled, index, clickCallback}) {

	var svgclass = "size-6 "
	if (!filled) 
		svgclass += "fill-transparent"


	return (
		<button onClick={() => clickCallback(index)}>
			<svg className={svgclass}>
				<circle r="10" cx="12" cy="12" stroke="black" strokeWidth="2"/>
			</svg>
		</button>
	)
}