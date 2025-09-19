import { Link } from 'react-router-dom';

export const Header = () => {
    return (
        <div className="w-full flex flex-col items-center justify-center">
            <h1 className={"text-5xl font-bold"}>Which element are you?</h1>
            <p className={"my-4"}>(based on completely random things)</p>

            <div className={"flex items-center gap-4"}>
                <Link to={"/"}>Home</Link>
                <Link to={"/quiz"}>Quiz</Link>
            </div>
        </div>
    )
}
