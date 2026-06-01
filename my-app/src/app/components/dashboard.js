import Sidebar from './sidebar'
import DashboardContent from './DashboardContent'
import { supabase } from '../supabase'

const Dashboard = async () => {
  const { data, error } = await supabase
    .from('courses')
    .select('id, title, progress, icon_name')

  return (
    <div className="min-h-screen bg-[#070b14] md:flex">
      <Sidebar />
      <DashboardContent courses={data ?? []} hasError={Boolean(error)} />
    </div>
  )
}

export default Dashboard
