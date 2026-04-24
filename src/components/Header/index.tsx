//Refactorizar codigo 
interface HeaderProps{
    appName: string;
}

const Header = ({appName}: HeaderProps) =>{
    return (
        <header>
            <h1>{appName}</h1>
        </header>
    )
}
export default Header;


