import './style.css';
import git from './../../img/icons/git2.svg'

function ButtonGitHub({link}) {
    return (
        <a href={link} target='_blank' rel='noreferrer' className="button-outline">
            <img src={git} alt="Иконка" />
            GitHub repository
        </a>
    )
}

export default ButtonGitHub