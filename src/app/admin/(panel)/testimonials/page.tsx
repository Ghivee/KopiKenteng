import { getTestimonials } from "../../actions"
import TestimonialsClient from "./TestimonialsClient"

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()
  return <TestimonialsClient testimonials={testimonials} />
}
