interface Props {
  counter: number,
}

export const ShowCounter = ({counter}: Props) => {
  return (
    <div className="flex items-center justify-center text-[10rem] min-w-[300px] h-[200px] rounded-2xl text-white bg-linear-to-r from-cyan-300 to-blue-700 box shadow-lg ">
      {counter}
    </div>
  )
}