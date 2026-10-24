import Sidebar from './Sidebar'
import Header from './Header'
import {useCommunity} from '../../hooks/useCommunity'
export default function AppLayout({children}){const {community}=useCommunity();return <div className="app"><Sidebar community={community}/><main className="main"><Header community={community}/><section className="content">{children}</section></main></div>}
