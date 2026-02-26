import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    try {
      await login(formData.email, formData.password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#F7F3EE' }}>
      
      {/* Left panel — decorative */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12"
        style={{ backgroundColor: '#2C4A35' }}>
        
        <div>
          <h1 className="font-serif text-3xl text-white mb-2">MindBridge</h1>
          <p style={{ color: '#7FAD8A' }} className="text-sm">
            Your private space to reflect
          </p>
        </div>

        <div className="animate-float">
          <blockquote className="font-serif italic text-2xl leading-relaxed"
            style={{ color: '#B8D4BE' }}>
            "Writing is the painting of the voice."
          </blockquote>
          <p className="mt-4 text-sm" style={{ color: '#5A8A68' }}>
            — Voltaire
          </p>
        </div>

        <div className="flex gap-2">
          {['#2C4A35', '#3D5A47', '#4E6B58'].map((c, i) => (
            <div key={i} className="h-1 rounded-full flex-1"
              style={{ backgroundColor: i === 1 ? '#7FAD8A' : '#3D5A47' }} />
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-10">
            <h1 className="font-serif text-2xl" style={{ color: '#2C4A35' }}>
              MindBridge
            </h1>
          </div>

          <div className="animate-fade-up">
            <h2 className="font-serif text-2xl mb-1" style={{ color: '#2C4A35' }}>
              Welcome back
            </h2>
            <p className="text-sm mb-8" style={{ color: '#8A8078' }}>
              Your journal is waiting for you
            </p>

            {error && (
              <div className="rounded-lg px-4 py-3 mb-6 text-sm animate-fade-in"
                style={{ backgroundColor: '#FDF0F0', color: '#C53030', border: '1px solid #F5C6C6' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="animate-fade-up delay-100" style={{ opacity: 0 }}>
                <label className="block text-xs font-medium mb-1.5 tracking-wide uppercase"
                  style={{ color: '#8A8078' }}>
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid #E4DDD5',
                    color: '#2C2420',
                  }}
                  onFocus={e => e.target.style.borderColor = '#3D5A47'}
                  onBlur={e => e.target.style.borderColor = '#E4DDD5'}
                />
              </div>

              <div className="animate-fade-up delay-200" style={{ opacity: 0 }}>
                <label className="block text-xs font-medium mb-1.5 tracking-wide uppercase"
                  style={{ color: '#8A8078' }}>
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid #E4DDD5',
                    color: '#2C2420',
                  }}
                  onFocus={e => e.target.style.borderColor = '#3D5A47'}
                  onBlur={e => e.target.style.borderColor = '#E4DDD5'}
                />
              </div>

              <div className="animate-fade-up delay-300" style={{ opacity: 0 }}>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-xl text-sm font-medium 
                           transition-all duration-200 mt-2"
                  style={{
                    backgroundColor: isLoading ? '#5A8A68' : '#2C4A35',
                    color: '#FFFFFF',
                    transform: isLoading ? 'scale(0.98)' : 'scale(1)'
                  }}
                  onMouseEnter={e => {
                    if (!isLoading) e.target.style.backgroundColor = '#3D5A47'
                  }}
                  onMouseLeave={e => {
                    if (!isLoading) e.target.style.backgroundColor = '#2C4A35'
                  }}
                >
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </button>
              </div>
            </form>

            <p className="text-center text-sm mt-8" style={{ color: '#8A8078' }}>
              No account yet?{' '}
              <Link to="/register"
                className="font-medium transition-colors"
                style={{ color: '#2C4A35' }}>
                Create one
              </Link>
            </p>

            <p className="text-center text-xs mt-6" style={{ color: '#C0B8B0' }}>
              Your thoughts are private and secure
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage