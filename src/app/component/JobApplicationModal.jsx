"use client"
import { useState } from "react"
import { supabase } from "@/lib/supabase"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Briefcase, Upload, FileText, CheckCircle2 } from "lucide-react"
import { toast } from "sonner"

export default function JobApplicationModal({ job, open, onClose, onSuccess }) {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    cover_letter: ""
  })
  const [resumeFile, setResumeFile] = useState(null)

  const handleFileChange = e => {
    const file = e.target.files?.[0]
    if (file) {
      const fileType = file.type
      const validTypes = [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ]

      if (!validTypes.includes(fileType)) {
        toast.error("Please upload a PDF or DOCX file")
        e.target.value = ""
        return
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB")
        e.target.value = ""
        return
      }

      setResumeFile(file)
    }
  }

  const uploadResume = async file => {
    const fileExt = file.name.split(".").pop()
    const fileName = `${Math.random()
      .toString(36)
      .substring(2)}-${Date.now()}.${fileExt}`
    const filePath = `${fileName}`

    const { error: uploadError } = await supabase.storage
      .from("resumes")
      .upload(filePath, file)

    if (uploadError) {
      throw uploadError
    }

    const { data } = supabase.storage.from("resumes").getPublicUrl(filePath)

    return data.publicUrl
  }

  const handleSubmit = async e => {
    e.preventDefault()

    if (!resumeFile) {
      toast.error("Please upload your resume")
      return
    }

    setLoading(true)

    try {
      const resumeUrl = await uploadResume(resumeFile)

      const { error } = await supabase.from("job_applications").insert([
        {
          job_id: job.id,
          full_name: formData.full_name,
          email: formData.email,
          phone: formData.phone,
          cover_letter: formData.cover_letter,
          resume_url: resumeUrl,
          status: "new"
        }
      ])

      if (error) throw error

      setSubmitted(true)
      setTimeout(() => {
        onSuccess()
        handleClose()
      }, 3000)
    } catch (error) {
      toast.error(error.message || "Failed to submit application")
      console.error("Error submitting application:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setFormData({
      full_name: "",
      email: "",
      phone: "",
      cover_letter: ""
    })
    setResumeFile(null)
    setSubmitted(false)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Briefcase className="w-6 h-6 text-teal" />
            Apply for Position
          </DialogTitle>
          <DialogDescription>
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-navy text-lg">{job.title}</h3>
              <p className="text-gray-600">{job.company_name}</p>
              <p className="text-sm text-gray-500 mt-1">
                {job.location} • {job.job_type}
              </p>
            </div>
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="text-center py-12">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-12 h-12 text-green-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-navy mb-3">
              Application Submitted!
            </h3>
            <p className="text-gray-600 mb-2">
              Thank you for applying to{" "}
              <span className="font-semibold">{job.title}</span>
            </p>
            <p className="text-gray-500 text-sm">
              We've received your application and will review it shortly. You'll
              hear from us soon!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="full_name">Full Name *</Label>
                <Input
                  id="full_name"
                  value={formData.full_name}
                  onChange={e =>
                    setFormData({ ...formData, full_name: e.target.value })
                  }
                  required
                  placeholder="John Doe"
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={e =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  placeholder="john.doe@example.com"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={e =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                required
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div>
              <Label htmlFor="cover_letter">Cover Letter *</Label>
              <Textarea
                id="cover_letter"
                value={formData.cover_letter}
                onChange={e =>
                  setFormData({ ...formData, cover_letter: e.target.value })
                }
                required
                rows={6}
                placeholder="Tell us why you're a great fit for this position..."
                className="resize-none"
              />
              <p className="text-sm text-gray-500 mt-1">
                {formData.cover_letter.length} / 1000 characters
              </p>
            </div>

            <div>
              <Label htmlFor="resume">Resume / CV *</Label>
              <div className="mt-2">
                <label
                  htmlFor="resume"
                  className="flex items-center justify-center w-full h-32 px-4 transition bg-white border-2 border-gray-300 border-dashed rounded-lg appearance-none cursor-pointer hover:border-teal focus:outline-none"
                >
                  <div className="flex flex-col items-center space-y-2">
                    {resumeFile ? (
                      <>
                        <FileText className="w-8 h-8 text-teal" />
                        <span className="font-medium text-gray-700">
                          {resumeFile.name}
                        </span>
                        <span className="text-xs text-gray-500">
                          {(resumeFile.size / 1024 / 1024).toFixed(2)} MB
                        </span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-8 h-8 text-gray-400" />
                        <span className="font-medium text-gray-600">
                          Click to upload your resume
                        </span>
                        <span className="text-xs text-gray-500">
                          PDF or DOCX (Max 5MB)
                        </span>
                      </>
                    )}
                  </div>
                  <input
                    id="resume"
                    type="file"
                    className="hidden"
                    accept=".pdf,.docx"
                    onChange={handleFileChange}
                    required
                  />
                </label>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>Privacy Notice:</strong> Your personal information will
                be handled in accordance with data protection regulations and
                used solely for recruitment purposes.
              </p>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 bg-teal hover:bg-teal/90"
              >
                {loading ? "Submitting..." : "Submit Application"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                disabled={loading}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
