import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { type Collection } from '@/lib/supabase'

interface CollectionCardProps {
  collection: Collection
  onViewProducts: (collectionId: string) => void
}

export const CollectionCard = ({ collection, onViewProducts }: CollectionCardProps) => {
  return (
    <Card className="bg-white rounded-3xl border-0 shadow-lg hover:shadow-2xl transition-all duration-300 group overflow-hidden">
      <CardContent className="p-0">
        <div className="aspect-[4/3] bg-gradient-to-br from-sage-green/10 to-accent/10 overflow-hidden relative">
          {collection.image ? (
            <img 
              src={collection.image} 
              alt={collection.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
              No image
            </div>
          )}
          
          {collection.featured && (
            <div className="absolute top-4 right-4">
              <span className="bg-coral text-white text-xs px-3 py-1.5 rounded-full font-bold shadow-lg">
                Destacada
              </span>
            </div>
          )}
        </div>
        
        <div className="p-6">
          <h3 className="text-secondary font-bold text-2xl mb-3 line-clamp-2 group-hover:text-coral transition-colors">
            {collection.name}
          </h3>
          
          {collection.description && (
            <p className="text-muted-foreground text-sm mb-6 line-clamp-2 leading-relaxed">
              {collection.description}
            </p>
          )}
          
          <Button 
            variant="outline" 
            className="w-full rounded-full font-semibold border-2 border-secondary text-secondary hover:bg-secondary hover:text-white transition-all"
            onClick={() => onViewProducts(collection.id)}
          >
            Ver Productos
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}