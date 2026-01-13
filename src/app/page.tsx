"use client"

import React, { useEffect, useMemo, useRef, useState } from 'react'
import { FaBrain, FaMicrophone, FaHeart, FaCheck, FaTimes, FaLock } from 'react-icons/fa'
import Head from 'next/head'

// 类型定义
type SensorStatus = 'disconnected' | 'connecting' | 'connected'
type DetectStatus = 'idle' | 'checking' | 'success' | 'fail'

// 单个传感器卡片组件
const SensorCard = ({
  title,
  subtitle,
  status,
  accent,
  icon,
}: {
  title: string
  subtitle: string
  status: SensorStatus
  accent: string
  icon: React.ReactNode
}) => {
  const statusColor =
    status === 'connected' ? 'text-emerald-400' :
    status === 'connecting' ? 'text-yellow-400' :
    'text-rose-400'

  return (
    <div className="glass-card neo-brutalism p-5">
      <div className={`absolute -inset-px rounded-xl bg-gradient-to-r ${accent} blur opacity-20`} />
      <div className="relative flex items-center gap-3">
        <div className="text-2xl glow-effect">{icon}</div>
        <div>
          <div className="text-sm text-white/70">{subtitle}</div>
          <div className="text-lg font-semibold gradient-text">{title}</div>
        </div>
        <div className={`status-pill ml-auto font-medium ${statusColor}`}>
          {status === 'connecting' ? '连接中...' : status === 'connected' ? '已连接' : '未连接'}
        </div>
      </div>
    </div>
  )
}


export default function Home() {
  const [eegStatus, setEegStatus] = useState<SensorStatus>('disconnected')
  const [voiceStatus, setVoiceStatus] = useState<SensorStatus>('disconnected')
  const [pulseStatus, setPulseStatus] = useState<SensorStatus>('disconnected')
  const [detectStatus, setDetectStatus] = useState<DetectStatus>('idle')

  const timeouts = useRef<number[]>([])

  const allConnected = useMemo(
    () => [eegStatus, voiceStatus, pulseStatus].every((s) => s === 'connected'),
    [eegStatus, voiceStatus, pulseStatus]
  )

  useEffect(() => {
    return () => {
      timeouts.current.forEach((id) => window.clearTimeout(id))
      timeouts.current = []
    }
  }, [])

  const resetConnections = () => {
    timeouts.current.forEach((id) => window.clearTimeout(id))
    timeouts.current = []
    setEegStatus('disconnected')
    setVoiceStatus('disconnected')
    setPulseStatus('disconnected')
    setDetectStatus('idle')
  }

  const simulateCheck = () => {
    resetConnections()
    setDetectStatus('checking')

    setEegStatus('connecting')
    setVoiceStatus('connecting')
    setPulseStatus('connecting')

    // 模拟连接延迟
    timeouts.current.push(
      window.setTimeout(() => setEegStatus('connected'), 900)
    )
    timeouts.current.push(
      window.setTimeout(() => setVoiceStatus('connected'), 1800)
    )
    timeouts.current.push(
      window.setTimeout(() => {
        const success = Math.random() > 0.2
        setPulseStatus(success ? 'connected' : 'disconnected')
        setDetectStatus(
          success && eegStatus === 'connected' && voiceStatus === 'connected'
            ? 'success'
            : 'fail'
        )
      }, 2600)
    )
  }

  const onStartMeasure = () => {
    if (!allConnected) return
    alert('信息录入窗口弹出（模拟）')
  }

  return (
    <>
      <Head>
        <title>心理健康小屋 | 智能测评平台</title>
        <meta
          name="description"
          content="心理健康小屋：一键检测传感器、信息录入与测量流程，打造高端设计与专业体验。"
        />
      </Head>

      <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-6">
        {/* 艺术化背景 blobs（装饰） */}
        <div 
          className="absolute w-[520px] h-[520px] rounded-full opacity-90 mix-blend-screen pointer-events-none"
          style={{ 
            top: '-8rem', 
            left: '-6rem', 
            background: `radial-gradient(circle at 30% 30%, rgba(${parseInt('00aaff'.substr(0,2), 16)},${parseInt('00aaff'.substr(2,2), 16)},${parseInt('00aaff'.substr(4,2), 16)},0.12), transparent 30%)`,
            filter: 'blur(60px)',
            animation: 'float 9s ease-in-out infinite'
          }} 
        />
        <div 
          className="absolute w-[320px] h-[320px] rounded-full opacity-90 mix-blend-screen pointer-events-none"
          style={{ 
            top: '4rem', 
            right: '-6rem', 
            background: `radial-gradient(circle at 20% 30%, rgba(${parseInt('ff3366'.substr(0,2), 16)},${parseInt('ff3366'.substr(2,2), 16)},${parseInt('ff3366'.substr(4,2), 16)},0.08), transparent 30%)`,
            filter: 'blur(60px)',
            animation: 'float 12s ease-in-out infinite'
          }} 
        />
        <div 
          className="absolute w-[180px] h-[180px] rounded-full opacity-90 mix-blend-screen pointer-events-none"
          style={{ 
            bottom: '-6rem', 
            left: '10rem', 
            background: `radial-gradient(circle at 30% 30%, rgba(${parseInt('0077cc'.substr(0,2), 16)},${parseInt('0077cc'.substr(2,2), 16)},${parseInt('0077cc'.substr(4,2), 16)},0.1), transparent 30%)`,
            filter: 'blur(60px)',
            animation: 'float 7s ease-in-out infinite'
          }} 
        />

        <div className="mx-auto max-w-6xl app-container relative">
          <div className="art-pattern" aria-hidden />
          {/* Hero 卡片 */}
          <section className="glass-card neo-brutalism mt-6 mb-10 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <div className="status-pill glow-effect">
                  <span className="h-2 w-2 rounded-full bg-[var(--primary)] animate-pulse" />
                  心理健康小屋
                </div>
                <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight gradient-text shine-effect">
                  心理健康小屋
                </h1>
                <p className="mt-4 text-white/70 max-w-xl">
                  一站式的智能测评平台。连接传感器，自动检测设备状态，并在全部就绪后开始测量与数据采集。
                </p>

                <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={simulateCheck}
                    disabled={detectStatus === 'checking'}
                    className="glass-card neo-brutalism gradient-border shine-effect px-6 py-3 text-sm font-medium"
                  >
                    {detectStatus === 'checking' ? '检测中...' : '设备检测'}
                  </button>

                  <button
                    onClick={onStartMeasure}
                    disabled={!allConnected}
                    className={`glass-card neo-brutalism px-6 py-3 text-sm font-semibold ${
                      allConnected 
                        ? 'gradient-border shine-effect' 
                        : 'opacity-50 cursor-not-allowed'
                    }`}
                  >
                    开始测量
                  </button>
                </div>
              </div>

              <div className="relative">
                <div className="glass-card shine-effect">
                  {/* 更艺术化的 SVG 叠层 */}
                  <svg className="w-full h-64" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="hero-art">
                    <defs>
                      <linearGradient id="a1" x1="0" x2="1">
                        <stop offset="0" stopColor="var(--primary)" stopOpacity="0.26"/>
                        <stop offset="1" stopColor="var(--accent)" stopOpacity="0.14"/>
                      </linearGradient>
                      <filter id="gblur"><feGaussianBlur stdDeviation="24"/></filter>
                    </defs>
                    <rect width="100%" height="100%" fill="var(--surface-1)" />
                    <g filter="url(#gblur)">
                      <circle cx="120" cy="60" r="120" fill="url(#a1)" />
                      <circle cx="660" cy="140" r="160" fill="var(--primary-dark)" opacity="0.3" />
                    </g>
                    <g opacity="0.08" fill="#ffffff">
                      <rect x="32" y="24" width="160" height="36" rx="12"/>
                      <rect x="32" y="72" width="120" height="8" rx="6"/>
                    </g>
                  </svg>
                </div>
                <div className="absolute -bottom-6 left-6 glass-card neo-brutalism p-3 hidden sm:flex items-center gap-3 float-effect">
                  <FaBrain className="text-[var(--accent)]" />
                  <div className="text-sm">
                    <div className="font-medium">智能检测</div>
                    <div className="text-xs text-white/60">快速、可靠</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 传感器状态 */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <SensorCard
            title="脑电传感器"
            subtitle="EEG Sensor"
            status={eegStatus}
            accent="from-indigo-400/30 to-blue-500/20"
            icon={<FaBrain />}
          />
          <SensorCard
            title="语音模块"
            subtitle="Voice Module"
            status={voiceStatus}
            accent="from-rose-400/30 to-fuchsia-500/20"
            icon={<FaMicrophone />}
          />
          <SensorCard
            title="脉搏传感器"
            subtitle="Pulse Sensor"
            status={pulseStatus}
            accent="from-emerald-400/30 to-teal-500/20"
            icon={<FaHeart />}
          />
        </section>

        {/* 操作按钮 */}
        <section className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={simulateCheck}
            disabled={detectStatus === 'checking'}
            className="neo-brutalism glass-card inline-flex items-center justify-center px-5 py-3 text-sm font-medium"
          >
            <div className="mr-3 relative h-4 w-4 flex items-center justify-center">
              {detectStatus === 'checking' && (
                <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-transparent animate-spin" />
              )}
              {detectStatus === 'success' && <FaCheck className="h-4 w-4 text-emerald-400 glow-effect" />}
              {detectStatus === 'fail' && <FaTimes className="h-4 w-4 text-rose-400 glow-effect" />}
            </div>
            设备检测
          </button>

          <button
            onClick={onStartMeasure}
            disabled={!allConnected}
            className={`neo-brutalism glass-card inline-flex items-center justify-center px-6 py-3 text-sm font-semibold ${
              allConnected
                ? 'gradient-border shine-effect'
                : 'opacity-50 cursor-not-allowed'
            }`}
            aria-disabled={!allConnected}
          >
            <span className="mr-2">
              {allConnected ? (
                <FaCheck className="h-5 w-5 glow-effect" style={{ color: 'var(--primary)' }} />
              ) : (
                <FaLock className="h-5 w-5" />
              )}
            </span>
            开始测量
          </button>

          <button
            onClick={resetConnections}
            className="neo-brutalism glass-card inline-flex items-center justify-center px-4 py-3 text-xs text-white/70"
          >
            重置状态
          </button>
        </section>

        {/* 检测结果提示 */}
        {detectStatus === 'success' && (
          <div className="glass-card neo-brutalism mt-6 max-w-2xl mx-auto p-4 gradient-border shine-effect">
            <div className="flex items-center gap-3">
              <FaCheck className="text-[var(--primary)] glow-effect" />
              <div>
                <div className="font-medium">设备连接成功</div>
                <div className="text-xs text-white/70">所有模块已连接，您可以开始信息录入并执行测量。</div>
              </div>
            </div>
          </div>
        )}
        {detectStatus === 'fail' && (
          <div className="glass-card neo-brutalism mt-6 max-w-2xl mx-auto p-4">
            <div className="flex items-center gap-3">
              <FaTimes className="text-[var(--accent)] glow-effect" />
              <div>
                <div className="font-medium">检测未通过</div>
                <div className="text-xs text-white/70">部分模块未连接，请检查设备并重试。</div>
              </div>
            </div>
          </div>
        )}
        </div>
      </main>
    </>
  )
}
