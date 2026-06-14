export default function Features() {
  const features = [
    {
      title: 'Real-Time Analysis',
      description: 'AI-powered instant crowd density detection and behavior analysis',
      icon: '⚡',
    },
    {
      title: 'Safety Alerts',
      description: 'Immediate notifications for anomalies and potential risks',
      icon: '🔔',
    },
    {
      title: 'Advanced Analytics',
      description: 'Comprehensive insights into crowd patterns and movements',
      icon: '📊',
    },
    {
      title: 'Multi-Camera Support',
      description: 'Seamless integration with multiple camera feeds',
      icon: '🎥',
    },
  ]

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Powerful Features</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Enterprise-grade crowd management powered by cutting-edge AI technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group glass-hover p-8 rounded-2xl border border-white/10 transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.2)]"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>

              {/* Accent line */}
              <div className="h-1 w-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-6 group-hover:w-24 transition-all duration-300"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-6">Ready to enhance your security?</p>
          <button className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-300">
            Schedule Demo
          </button>
        </div>
      </div>
    </section>
  )
}
