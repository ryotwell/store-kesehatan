import { useState, useEffect } from 'react'
import { Button } from '@/Components/ui/button'
import { Badge } from '@/Components/ui/badge'
import { Input } from '@/Components/ui/input'
import { Card, CardContent } from '@/Components/ui/card'
import { Search, ArrowRight, ShoppingBag, Flame, Activity } from 'lucide-react'
import { Carousel, CarouselContent, CarouselItem } from '@/Components/ui/carousel'
import { usePage } from '@inertiajs/react'

interface Product {
  id: number
  name: string
  image: string
  price: number
  rating: number
  reviews: number
  trending: boolean
  discount?: string
  tag: string
}

const storeData = {
  title: 'Your Health, Our Priority',
  subtitle: 'Discover premium healthcare products, vitamins, and supplements. Trusted by professionals and delivered to your doorstep.',
  featuredProducts: [
    {
      id: 1,
      name: 'Smart Health Monitor',
      image: '/products/product-bp-monitor.png',
      price: 1250000,
      rating: 4.9,
      reviews: 128,
      trending: true,
      tag: 'Best Seller',
    },
    {
      id: 2,
      name: 'KN95 Protective Masks',
      image: '/products/product-masks.png',
      price: 150000,
      rating: 4.8,
      reviews: 256,
      trending: true,
      discount: 'Bulk Save',
      tag: 'Essential',
    },
    {
      id: 3,
      name: 'Premium Omega-3',
      image: '/products/product-omega3.png',
      price: 450000,
      rating: 4.7,
      reviews: 189,
      trending: true,
      discount: 'Buy 1 Get 1',
      tag: 'Supplement',
    },
    {
      id: 4,
      name: 'Advanced Thermometer',
      image: '/products/product-thermometer.png',
      price: 350000,
      rating: 4.9,
      reviews: 312,
      trending: true,
      tag: 'Diagnostic',
    },
  ] as Product[],
}

export default function StorefrontHero2() {
  const { heroProducts } = usePage().props

  const [searchQuery, setSearchQuery] = useState('')
  const [api, setApi] = useState<{
    selectedScrollSnap: () => number
    scrollTo: (index: number) => void
  }>()
  const [currentSlide, setCurrentSlide] = useState(0)

  // Auto-scroll functionality
  useEffect(() => {
    if (!api) return

    const interval = setInterval(() => {
      const nextSlide = (currentSlide + 1) % heroProducts.length
      api.scrollTo(nextSlide)
      setCurrentSlide(nextSlide)
    }, 5000)

    return () => clearInterval(interval)
  }, [api, currentSlide])

  return (
    <section className='from-background to-emerald-50/20 relative bg-linear-to-b'>
      <div className='relative container mx-auto px-4 py-16 md:px-8 lg:px-12 lg:py-20'>
        <div className='grid grid-cols-1 items-center gap-12 lg:grid-cols-2'>
          <header className='space-y-8'>
            <Badge variant='outline' className='rounded-full px-4 py-2 border-emerald-200 text-emerald-700 bg-emerald-50'>
              <Activity className='me-1 !size-4' />
              Trusted Healthcare Partner
            </Badge>

            <h1 className='text-5xl leading-tight font-bold text-balance md:text-6xl lg:text-7xl text-emerald-950'>{storeData.title}</h1>

            <p className='text-muted-foreground max-w-lg text-xl text-balance'>{storeData.subtitle}</p>

            <div className='relative max-w-md'>
              <Input
                type='search'
                placeholder='Search medicines, devices...'
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className='h-14 rounded-full pe-4 pl-12 text-lg border-emerald-100 focus-visible:ring-emerald-500'
                aria-label='Search products'
              />
              <Search className='text-emerald-500 absolute start-4 top-1/2 size-5 -translate-y-1/2' />
              <Button size='lg' className='absolute end-2 top-1/2 -translate-y-1/2 cursor-pointer rounded-full px-6 bg-emerald-600 hover:bg-emerald-700'>
                Search
              </Button>
            </div>

            <div className='flex gap-4'>
              <Button size='lg' className='cursor-pointer gap-2 rounded-full px-8 bg-emerald-600 hover:bg-emerald-700'>
                Upload Prescription
                <ArrowRight className='size-4' />
              </Button>
              <Button size='lg' variant='outline' className='cursor-pointer gap-2 rounded-full px-8 border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800'>
                <ShoppingBag className='size-4' />
                Shop Store
              </Button>
            </div>
          </header>

          <div className='flex flex-col gap-4'>
            <div className='relative h-[500px] w-full border-0'>
              <Carousel
                className='group size-full'
                setApi={setApi}
                opts={{
                  align: 'start',
                  loop: true,
                  duration: 20,
                  skipSnaps: true,
                }}
                onSelect={() => {
                  if (api) {
                    setCurrentSlide(api.selectedScrollSnap())
                  }
                }}
              >
                <CarouselContent className='h-full'>
                  {heroProducts.map(product => (
                    <CarouselItem key={product.id} className='h-full'>
                      <Card className='relative size-full overflow-hidden py-4 border-none shadow-xl shadow-emerald-100/50'>
                        <CardContent className='px-4 h-full'>
                          <div className='relative size-full overflow-hidden rounded-2xl'>
                            <img
                              src={product.image}
                              alt={product.name}
                              className='h-full w-full object-contain'
                              loading='lazy'
                            />
                          </div>
                          <div className='from-emerald-950/80 via-transparent absolute inset-0 bg-linear-to-t to-transparent opacity-60 rounded-2xl mx-4' />

                          <div className='text-white absolute inset-0 flex flex-col justify-end p-12'>
                            <div className='relative z-10 max-w-md space-y-4 text-shadow-sm p-4 rounded-2xl -left-8 bottom-0'>
                              <Badge className='w-fit rounded-full bg-emerald-500 hover:bg-emerald-600 border-none'>{product.category.name}</Badge>
                              <h2 className='text-4xl font-bold drop-shadow-md'>{product.name}</h2>
                              <div className='flex items-center gap-4 pt-2'>
                                <Button size='lg' className='cursor-pointer rounded-full bg-white text-emerald-900 hover:bg-emerald-50 font-bold border-none'>
                                  View Details
                                </Button>
                              </div>
                            </div>
                          </div>

                          {/* {product.trending && (
                            <div className='text-emerald-700 bg-white/90 absolute end-8 top-8 flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium backdrop-blur-md shadow-sm'>
                              <Flame className='size-4 fill-orange-500 text-orange-500' /> Hot Item
                            </div>
                          )} */}
                        </CardContent>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>

            {/* Dots Navigation - Enhanced */}
            <div className='relative mt-8 flex justify-center gap-3'>
              {heroProducts.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    api?.scrollTo(index)
                    setCurrentSlide(index)
                  }}
                  className={`relative size-3 rounded-full transition-all ${currentSlide === index ? 'bg-emerald-600 w-8' : 'bg-emerald-200 hover:bg-emerald-300'}`}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={currentSlide === index ? 'step' : undefined}
                >
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
