import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard'

export function App() {
    return (
        <>
            <TwitterFollowCard userName="midudev" name="Miguel Angel" isFollowing={true} />
            <TwitterFollowCard userName="pheralb" name="Pablo Hernandez" isFollowing={false} />
            <TwitterFollowCard userName="elonmusk" name="Elon Musk" isFollowing={true} />
            <TwitterFollowCard userName="vxnder" name="Vanderlei" isFollowing={false} />
        </>
    )
}