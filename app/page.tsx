'use client'
import { useEffect, useState } from 'react'

export default function Home() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')

  async function refresh() {
    const res = await fetch('/api/todos', {
      headers: { 'x-api-key': process.env.NEXT_PUBLIC_API_KEY || '' }
    })
    setTodos(await res.json())
  }

  useEffect(() => { refresh() }, [])

  async function addTodo(e) {
    e.preventDefault()
    await fetch('/api/todos', {
      method: 'POST',
      headers: { 'x-api-key': process.env.NEXT_PUBLIC_API_KEY || '' },
      body: JSON.stringify({ title })
    })
    setTitle('')
    refresh()
  }

  async function toggle(id, done) {
    await fetch('/api/todos', {
      method: 'PUT',
      headers: { 'x-api-key': process.env.NEXT_PUBLIC_API_KEY || '' },
      body: JSON.stringify({ id, done: !done })
    })
    refresh()
  }

  async function remove(id) {
    await fetch('/api/todos', {
      method: 'DELETE',
      headers: { 'x-api-key': process.env.NEXT_PUBLIC_API_KEY || '' },
      body: JSON.stringify({ id })
    })
    refresh()
  }

  return (
    <main style={{
      maxWidth: 900,
      margin: '0 auto',
      padding: 'clamp(16px, 5vw, 40px) clamp(8px, 4vw, 20px)',
      fontFamily: '"Orbitron", "JetBrains Mono", "Fira Code", monospace',
      minHeight: '100vh',
      boxSizing: 'border-box',
      width: '100%',
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Animated background grid */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px)
        `,
        backgroundSize: '30px 30px',
        animation: 'grid-move 20s linear infinite',
        zIndex: 0,
      }}></div>
      
      <div style={{
        background: 'linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(26,26,46,0.95) 50%, rgba(22,33,62,0.9) 100%)',
        borderRadius: '20px',
        padding: 'clamp(20px, 6vw, 40px)',
        boxShadow: `
          0 0 50px rgba(0,255,255,0.3),
          inset 0 0 50px rgba(0,255,255,0.1),
          0 20px 40px rgba(0,0,0,0.5)
        `,
        maxWidth: '100%',
        boxSizing: 'border-box',
        border: '2px solid rgba(0,255,255,0.3)',
        position: 'relative',
        zIndex: 1,
        backdropFilter: 'blur(10px)',
      }}>
        <h1 style={{
          fontSize: 'clamp(1.8rem, 7vw, 3rem)',
          fontWeight: '900',
          color: '#00ffff',
          marginBottom: '12px',
          textAlign: 'center',
          wordBreak: 'break-word',
          textShadow: '0 0 20px rgba(0,255,255,0.8), 0 0 40px rgba(0,255,255,0.4)',
          letterSpacing: '2px',
          textTransform: 'uppercase',
        }}>⚡ CYBER TODOS ⚡</h1>
        
        {/* Glitch line */}
        <div style={{
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #ff0080, #00ffff, #ff0080, transparent)',
          margin: '0 auto 20px',
          maxWidth: '300px',
          animation: 'glitch-line 2s ease-in-out infinite alternate',
        }}></div>
        
        <p style={{
          color: '#ff0080',
          textAlign: 'center',
          marginBottom: 'clamp(20px, 6vw, 40px)',
          fontSize: 'clamp(1rem, 3.5vw, 1.2rem)',
          wordBreak: 'break-word',
          textShadow: '0 0 10px rgba(255,0,128,0.5)',
          fontWeight: '600',
          letterSpacing: '1px',
        }}>MANAGE YOUR DIGITAL TASKS</p>
        
        <form onSubmit={addTodo} style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: 'clamp(24px, 6vw, 40px)'
        }}>
          <input 
            value={title} 
            onChange={e=>setTitle(e.target.value)} 
            placeholder="ENTER NEW TASK..." 
            required 
            style={{
              flex: 1,
              minWidth: '200px',
              padding: 'clamp(14px, 4vw, 18px)',
              background: 'rgba(0,0,0,0.7)',
              border: '2px solid #00ffff',
              borderRadius: '12px',
              fontSize: 'clamp(1rem, 3.5vw, 16px)',
              outline: 'none',
              transition: 'all 0.3s ease',
              boxSizing: 'border-box',
              color: '#00ffff',
              fontFamily: 'inherit',
              fontWeight: '600',
              letterSpacing: '1px',
              textShadow: '0 0 5px rgba(0,255,255,0.5)',
              boxShadow: 'inset 0 0 20px rgba(0,255,255,0.1)',
            }}
            onFocus={(e) => {
              (e.target as HTMLInputElement).style.borderColor = '#ff0080';
              (e.target as HTMLInputElement).style.boxShadow = '0 0 20px rgba(255,0,128,0.5), inset 0 0 20px rgba(255,0,128,0.1)';
            }}
            onBlur={(e) => {
              (e.target as HTMLInputElement).style.borderColor = '#00ffff';
              (e.target as HTMLInputElement).style.boxShadow = 'inset 0 0 20px rgba(0,255,255,0.1)';
            }}
          />
          <button style={{
            padding: 'clamp(14px, 4vw, 18px) clamp(24px, 7vw, 36px)',
            background: 'linear-gradient(135deg, #ff0080 0%, #00ffff 100%)',
            color: '#000',
            border: 'none',
            borderRadius: '12px',
            fontSize: 'clamp(1rem, 3.5vw, 16px)',
            fontWeight: '900',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            flexShrink: 0,
            textTransform: 'uppercase',
            letterSpacing: '1px',
            boxShadow: '0 0 20px rgba(0,255,255,0.5)',
            fontFamily: 'inherit',
          }}
          onMouseOver={(e) => {
            (e.target as HTMLButtonElement).style.transform = 'scale(1.05)';
            (e.target as HTMLButtonElement).style.boxShadow = '0 0 30px rgba(255,0,128,0.8)';
          }}
          onMouseOut={(e) => {
            (e.target as HTMLButtonElement).style.transform = 'scale(1)';
            (e.target as HTMLButtonElement).style.boxShadow = '0 0 20px rgba(0,255,255,0.5)';
          }}>
            ⚡ ADD TASK
          </button>
        </form>
        
        {todos.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: 'clamp(40px, 10vw, 60px) 0',
            color: '#00ffff',
            background: 'rgba(0,255,255,0.05)',
            borderRadius: '16px',
            border: '1px dashed rgba(0,255,255,0.3)',
          }}>
            <div style={{
              fontSize: 'clamp(3rem, 12vw, 5rem)', 
              marginBottom: '20px',
              filter: 'drop-shadow(0 0 10px rgba(0,255,255,0.8))',
            }}>�</div>
            <p style={{
              fontSize: 'clamp(1.1rem, 4vw, 1.4rem)',
              fontWeight: '700',
              textShadow: '0 0 10px rgba(0,255,255,0.5)',
              letterSpacing: '1px',
            }}>NO TASKS IN THE SYSTEM</p>
            <p style={{
              fontSize: 'clamp(0.9rem, 3vw, 1rem)',
              color: '#ff0080',
              marginTop: '8px',
              textShadow: '0 0 5px rgba(255,0,128,0.5)',
            }}>Initialize your first mission above</p>
          </div>
        ) : (
          <ul style={{listStyle: 'none', padding: 0, margin: 0}}>
            {todos.map((t:any)=> (
              <li key={t.id} style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 'clamp(10px, 3vw, 18px)',
                padding: 'clamp(16px, 4vw, 20px)',
                marginBottom: 'clamp(12px, 3vw, 16px)',
                background: t.done 
                  ? 'linear-gradient(135deg, rgba(0,255,255,0.1) 0%, rgba(255,0,128,0.05) 100%)'
                  : 'linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(26,26,46,0.9) 100%)',
                border: `2px solid ${t.done ? 'rgba(0,255,255,0.6)' : 'rgba(0,255,255,0.3)'}`,
                borderRadius: '16px',
                transition: 'all 0.3s ease',
                minWidth: 0,
                boxSizing: 'border-box',
                boxShadow: t.done
                  ? '0 0 20px rgba(0,255,255,0.4), inset 0 0 20px rgba(0,255,255,0.1)'
                  : '0 0 10px rgba(0,255,255,0.2), inset 0 0 20px rgba(0,0,0,0.3)',
                position: 'relative',
                overflow: 'hidden',
              }}>
                {/* Animated border for completed tasks */}
                {t.done && (
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(45deg, transparent, rgba(0,255,255,0.2), transparent)',
                    animation: 'border-flow 3s linear infinite',
                    borderRadius: '16px',
                    pointerEvents: 'none',
                  }}></div>
                )}
                
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'clamp(10px, 3vw, 16px)',
                  flex: 1,
                  cursor: 'pointer',
                  fontSize: 'clamp(1rem, 3.5vw, 16px)',
                  minWidth: 0,
                  wordBreak: 'break-word',
                  zIndex: 1,
                }}>
                  <input 
                    type="checkbox" 
                    checked={t.done} 
                    onChange={()=>toggle(t.id,t.done)}
                    style={{
                      width: 'clamp(18px, 4vw, 24px)',
                      height: 'clamp(18px, 4vw, 24px)',
                      cursor: 'pointer',
                      accentColor: '#00ffff',
                      transform: 'scale(1.2)',
                    }}
                  />
                  <span style={{
                    textDecoration: t.done ? 'line-through' : 'none',
                    color: t.done ? '#00ffff' : '#ffffff',
                    fontWeight: t.done ? '400' : '600',
                    wordBreak: 'break-word',
                    textShadow: t.done 
                      ? '0 0 10px rgba(0,255,255,0.8)' 
                      : '0 0 5px rgba(255,255,255,0.3)',
                    letterSpacing: '0.5px',
                    opacity: t.done ? '0.8' : '1',
                  }}>
                    {t.done ? '✅ COMPLETED: ' : '⚡ ACTIVE: '} {t.title.toUpperCase()}
                  </span>
                </label>
                <button 
                  onClick={()=>remove(t.id)}
                  style={{
                    padding: 'clamp(8px, 2.5vw, 12px) clamp(16px, 5vw, 20px)',
                    background: 'linear-gradient(135deg, #ff0080 0%, #ff4444 100%)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: 'clamp(0.8rem, 2.5vw, 12px)',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    flexShrink: 0,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    boxShadow: '0 0 15px rgba(255,0,128,0.5)',
                    zIndex: 1,
                  }}
                  onMouseOver={(e) => {
                    (e.target as HTMLButtonElement).style.transform = 'scale(1.1)';
                    (e.target as HTMLButtonElement).style.boxShadow = '0 0 25px rgba(255,0,128,0.8)';
                  }}
                  onMouseOut={(e) => {
                    (e.target as HTMLButtonElement).style.transform = 'scale(1)';
                    (e.target as HTMLButtonElement).style.boxShadow = '0 0 15px rgba(255,0,128,0.5)';
                  }}
                >
                  🗑️ DELETE
                </button>
              </li>
            ))}
          </ul>
        )}
        
        <div style={{
          marginTop: 'clamp(24px, 6vw, 40px)',
          paddingTop: 'clamp(16px, 4vw, 28px)',
          borderTop: '2px solid rgba(0,255,255,0.3)',
          textAlign: 'center',
          color: '#00ffff',
          fontSize: 'clamp(0.9rem, 2.8vw, 14px)',
          wordBreak: 'break-word',
          background: 'rgba(0,0,0,0.5)',
          padding: 'clamp(16px, 4vw, 24px)',
          borderRadius: '12px',
          boxShadow: 'inset 0 0 20px rgba(0,255,255,0.1)',
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-around',
            flexWrap: 'wrap',
            gap: 'clamp(16px, 4vw, 24px)',
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              minWidth: 'clamp(80px, 20vw, 120px)',
            }}>
              <div style={{
                fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                color: '#ff0080',
                textShadow: '0 0 10px rgba(255,0,128,0.8)',
                fontWeight: '900',
              }}>{todos.length}</div>
              <div style={{
                fontSize: 'clamp(0.7rem, 2vw, 0.9rem)',
                color: '#00ffff',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontWeight: '600',
              }}>TOTAL</div>
            </div>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              minWidth: 'clamp(80px, 20vw, 120px)',
            }}>
              <div style={{
                fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                color: '#00ff00',
                textShadow: '0 0 10px rgba(0,255,0,0.8)',
                fontWeight: '900',
              }}>{todos.filter(t => t.done).length}</div>
              <div style={{
                fontSize: 'clamp(0.7rem, 2vw, 0.9rem)',
                color: '#00ffff',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontWeight: '600',
              }}>COMPLETE</div>
            </div>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              minWidth: 'clamp(80px, 20vw, 120px)',
            }}>
              <div style={{
                fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                color: '#ffff00',
                textShadow: '0 0 10px rgba(255,255,0,0.8)',
                fontWeight: '900',
              }}>{todos.filter(t => !t.done).length}</div>
              <div style={{
                fontSize: 'clamp(0.7rem, 2vw, 0.9rem)',
                color: '#00ffff',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontWeight: '600',
              }}>PENDING</div>
            </div>
          </div>
          
          <div style={{
            marginTop: 'clamp(16px, 4vw, 20px)',
            fontSize: 'clamp(0.7rem, 2vw, 0.8rem)',
            color: '#ff0080',
            textShadow: '0 0 5px rgba(255,0,128,0.5)',
            letterSpacing: '2px',
            fontWeight: '600',
          }}>
            ⚡ CYBERPUNK TASK MANAGER v2.1 ⚡
          </div>
        </div>
      </div>
    </main>
  )
}
