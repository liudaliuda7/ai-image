import { Sidebar } from '../components/Sidebar/Sidebar'
import { Header } from '../components/Header/Header'
import { CreationArea } from '../components/CreationArea/CreationArea'
import { ImageGrid } from '../components/ImageGrid/ImageGrid'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="ml-16">
        <Header />
        
        <main className="max-w-6xl mx-auto px-6 py-8">
          <CreationArea />
          
          <div className="mt-12">
            <ImageGrid />
          </div>
        </main>
      </div>
    </div>
  )
}
