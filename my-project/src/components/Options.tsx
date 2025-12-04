type Props = {
  handleClick: () => void;
  isSelectedAnswer: boolean;
  optionsName: string;
};

const Options = ({ handleClick, isSelectedAnswer, optionsName }: Props) => {
  return (
    <div
      onClick={handleClick}
      className={`${
        isSelectedAnswer ? "bg-green-300" : ""
      } border p-2 rounded mb-1.5 hover:bg-slate-200 hover:text-slate-700 transition-all ease-in-out cursor-pointer`}
    >
      {optionsName}
    </div>
  );
};

export default Options;
