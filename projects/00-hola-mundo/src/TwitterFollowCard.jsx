export function TwitterFollowCard({ userName, name, isFollowing }) {
    const handleClick = () => {
        isFollowing = !isFollowing
    }

    return (
        <article className="tw-followCard">
            <header className="tw-followCard-header">
                <img 
                    className="tw-followCard-avatar"
                    alt={`Avatar de ${name}`} 
                    src={`https://unavatar.io/${userName}`} />
                <div className="tw-followCard-info">
                    <strong>{name}</strong>
                    <span className="tw-followCard-infoUserName">@{userName}</span>
                </div>
            </header>
            
            <aside>
                <button className="tw-followCard-button" onClick={handleClick}> 
                    {isFollowing ? 'Siguiendo' : 'Seguir'}
                </button>
            </aside>
        </article>
    )
}