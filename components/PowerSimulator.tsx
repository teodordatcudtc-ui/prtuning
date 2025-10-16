'use client'

import { useState, useEffect } from 'react'
import { Gauge, Zap, TrendingUp, Fuel } from 'lucide-react'

interface SimulatorData {
  stage: '1' | '2'
  baseHP: number
  baseTorque: number
  baseConsumption: number
  hpGain: number
  torqueGain: number
  consumptionGain: number
  price: number
}

export default function PowerSimulator() {
  const [selectedStage, setSelectedStage] = useState<'1' | '2'>('1')
  const [isAnimating, setIsAnimating] = useState(false)
  const [data, setData] = useState<SimulatorData>({
    stage: '1',
    baseHP: 150,
    baseTorque: 300,
    baseConsumption: 7.5,
    hpGain: 25,
    torqueGain: 30,
    consumptionGain: -15,
    price: 800
  })

  const stageData = {
    '1': {
      hpGain: 25,
      torqueGain: 30,
      consumptionGain: -15,
      price: 800,
      description: 'Optimizare software de bază pentru performanță îmbunătățită'
    },
    '2': {
      hpGain: 45,
      torqueGain: 55,
      consumptionGain: -20,
      price: 1200,
      description: 'Optimizare avansată cu modificări hardware pentru performanță maximă'
    }
  }

  useEffect(() => {
    setIsAnimating(true)
    const timer = setTimeout(() => {
      setData(prev => ({
        ...prev,
        stage: selectedStage,
        hpGain: stageData[selectedStage].hpGain,
        torqueGain: stageData[selectedStage].torqueGain,
        consumptionGain: stageData[selectedStage].consumptionGain,
        price: stageData[selectedStage].price
      }))
      setIsAnimating(false)
    }, 300)

    return () => clearTimeout(timer)
  }, [selectedStage, stageData])

  const currentStage = stageData[selectedStage]
  const newHP = Math.round(data.baseHP * (1 + data.hpGain / 100))
  const newTorque = Math.round(data.baseTorque * (1 + data.torqueGain / 100))
  const newConsumption = (data.baseConsumption * (1 + data.consumptionGain / 100)).toFixed(1)

  return (
    <section className="section-padding bg-pr-subtle/20">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Simulator Performanță
          </h2>
          <p className="text-xl text-pr-neutral/80 max-w-3xl mx-auto">
            Estimează îmbunătățirile de performanță pentru mașina ta cu serviciile noastre de chiptuning
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Controls */}
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-xl font-heading font-semibold text-white mb-4">
                  Selectează Stage-ul
                </h3>
                
                <div className="space-y-4">
                  <div className="flex space-x-4">
                    <button
                      onClick={() => setSelectedStage('1')}
                      className={`flex-1 p-4 rounded-lg border-2 transition-all duration-300 ${
                        selectedStage === '1'
                          ? 'border-pr-orange bg-pr-orange/10 text-pr-orange'
                          : 'border-pr-neutral/30 text-pr-neutral/70 hover:border-pr-orange/50'
                      }`}
                    >
                      <div className="text-lg font-semibold">Stage 1</div>
                      <div className="text-sm opacity-80">Optimizare Software</div>
                    </button>
                    <button
                      onClick={() => setSelectedStage('2')}
                      className={`flex-1 p-4 rounded-lg border-2 transition-all duration-300 ${
                        selectedStage === '2'
                          ? 'border-pr-orange bg-pr-orange/10 text-pr-orange'
                          : 'border-pr-neutral/30 text-pr-neutral/70 hover:border-pr-orange/50'
                      }`}
                    >
                      <div className="text-lg font-semibold">Stage 2</div>
                      <div className="text-sm opacity-80">Software + Hardware</div>
                    </button>
                  </div>

                  <div className="text-sm text-pr-neutral/70 p-4 bg-pr-subtle/30 rounded-lg">
                    {currentStage.description}
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-xl font-heading font-semibold text-white mb-4">
                  Preț Orientativ
                </h3>
                <div className="text-3xl font-bold text-pr-orange mb-2">
                  {data.price} RON
                </div>
                <p className="text-sm text-pr-neutral/70">
                  Prețul poate varia în funcție de modelul mașinii și complexitatea intervenției
                </p>
              </div>
            </div>

            {/* Results */}
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-xl font-heading font-semibold text-white mb-6">
                  Rezultate Estimate
                </h3>
                
                <div className="space-y-6">
                  {/* HP */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Zap className="w-6 h-6 text-pr-orange" />
                      <span className="text-pr-neutral/80">Putere (CP)</span>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">
                        {data.baseHP} → <span className="text-pr-orange">{newHP}</span>
                      </div>
                      <div className="text-sm text-pr-orange">
                        +{data.hpGain}% ({newHP - data.baseHP} CP)
                      </div>
                    </div>
                  </div>

                  {/* Torque */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <TrendingUp className="w-6 h-6 text-pr-turquoise" />
                      <span className="text-pr-neutral/80">Cuplu (Nm)</span>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">
                        {data.baseTorque} → <span className="text-pr-turquoise">{newTorque}</span>
                      </div>
                      <div className="text-sm text-pr-turquoise">
                        +{data.torqueGain}% ({newTorque - data.baseTorque} Nm)
                      </div>
                    </div>
                  </div>

                  {/* Consumption */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Fuel className="w-6 h-6 text-pr-orange" />
                      <span className="text-pr-neutral/80">Consum (L/100km)</span>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">
                        {data.baseConsumption} → <span className="text-pr-orange">{newConsumption}</span>
                      </div>
                      <div className="text-sm text-pr-orange">
                        {data.consumptionGain}% (mai puțin)
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress bars */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm text-pr-neutral/70 mb-2">
                    <span>Îmbunătățire Performanță</span>
                    <span>{data.hpGain}%</span>
                  </div>
                  <div className="w-full bg-pr-subtle rounded-full h-2">
                    <div 
                      className={`bg-gradient-to-r from-pr-orange to-pr-turquoise h-2 rounded-full transition-all duration-1000 ${
                        isAnimating ? 'animate-pulse' : ''
                      }`}
                      style={{ width: `${Math.min(data.hpGain, 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm text-pr-neutral/70 mb-2">
                    <span>Eficiență Combustibil</span>
                    <span>{Math.abs(data.consumptionGain)}%</span>
                  </div>
                  <div className="w-full bg-pr-subtle rounded-full h-2">
                    <div 
                      className={`bg-gradient-to-r from-pr-turquoise to-pr-orange h-2 rounded-full transition-all duration-1000 ${
                        isAnimating ? 'animate-pulse' : ''
                      }`}
                      style={{ width: `${Math.min(Math.abs(data.consumptionGain), 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <a 
              href="tel:0768423978" 
              className="btn-primary text-lg px-8 py-4"
            >
              Programează Consultația
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
