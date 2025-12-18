"use client"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HeroCarousel() {
  const [images, setImages] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadImages()
  }, [])

  useEffect(() => {
    if (images.length === 0) return

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [images.length])

  const loadImages = async () => {
    try {
      const { supabase } = await import("@/lib/supabase")
      const { data, error } = await supabase
        .from("carousel_images")
        .select("*")
        .eq("is_active", true)
        .order("order_index")

      if (data && data.length > 0) {
        setImages(data)
      }
    } catch (error) {
      console.error("Error loading carousel images:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const goToSlide = index => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    setCurrentIndex(prev => (prev - 1 + images.length) % images.length)
  }

  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % images.length)
  }

  if (isLoading) {
    return (
      <div className="w-full h-[600px] bg-gradient-to-br from-navy via-[#0d3454] to-[#0A2540] animate-pulse"></div>
    )
  }

  if (images.length === 0) {
    return null
  }

  return (
    <div className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden group">
      {images.map((image, index) => (
        <div
          key={image.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="relative w-full h-full">
            <img
              src={image.image_url}
              alt={image.title || "Carousel image"}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/50 to-transparent"></div>

            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-2xl">
                  {image.title && (
                    <h1
                      className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in"
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {image.title}
                    </h1>
                  )}
                  {image.description && (
                    <p className="text-xl md:text-2xl text-gray-100 mb-8 leading-relaxed animate-fade-in-delay">
                      {image.description}
                    </p>
                  )}
                  {image.link_url && (
                    <Button
                      asChild
                      size="lg"
                      className="bg-teal hover:bg-teal/90 text-white text-base px-8 py-6 shadow-xl animate-fade-in-delay-2"
                    >
                      <a href={image.link_url}>Learn More</a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {images.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full transition-all opacity-0 group-hover:opacity-100"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full transition-all opacity-0 group-hover:opacity-100"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-teal w-8"
                    : "bg-white/50 hover:bg-white/70"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
