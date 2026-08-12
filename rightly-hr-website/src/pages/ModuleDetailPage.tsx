import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import ModuleDetailView from './ModuleDetail'
import { getModuleById } from '../data/moduleDetails'
import Button from '../components/ui/Button'

export default function ModuleDetailPage() {
  const { moduleId } = useParams<{ moduleId: string }>()
  const module = moduleId ? getModuleById(moduleId) : undefined

  useEffect(() => {
    if (module) {
      document.title = `${module.name} – Rightly HR`
    }
  }, [module])

  if (!module) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Module Not Found</h1>
        <p className="text-gray-600 mb-6">The module you're looking for doesn't exist.</p>
        <Button to="/modules" variant="outline">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Modules
        </Button>
      </div>
    )
  }

  return <ModuleDetailView module={module} />
}
