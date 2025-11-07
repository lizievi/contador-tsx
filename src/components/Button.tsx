interface Props{
  text: string,
  handleClick: () => void,
}

export const Button = ({text, handleClick}: Props) => {
  return (
    <button onClick={handleClick} className="min-w-[150px] rounded-2xl p-3 transition duration-500 bg-cyan-300 text-xl hover:bg-blue-700 hover:text-white hover:cursor-pointer shadow-md">
      {text}
    </button>
  )
}