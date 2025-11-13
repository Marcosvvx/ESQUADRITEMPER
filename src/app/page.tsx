"use client"

import { useState } from "react"
import { CheckCircle2, Circle, ClipboardList, MapPin, User, Calendar, FileText } from "lucide-react"

interface ChecklistItem {
  id: string
  label: string
  checked: boolean
}

export default function Home() {
  const [nomeObra, setNomeObra] = useState("")
  const [endereco, setEndereco] = useState("")
  const [responsavel, setResponsavel] = useState("")
  const [data, setData] = useState("")
  const [observacoes, setObservacoes] = useState("")
  
  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    { id: "1", label: "Verificar local de instalação", checked: false },
    { id: "2", label: "Conferir medidas das esquadrilhas", checked: false },
    { id: "3", label: "Verificar estado das paredes", checked: false },
    { id: "4", label: "Conferir material recebido", checked: false },
    { id: "5", label: "Verificar ferramentas necessárias", checked: false },
    { id: "6", label: "Instalar esquadrilhas", checked: false },
    { id: "7", label: "Verificar nivelamento", checked: false },
    { id: "8", label: "Testar abertura e fechamento", checked: false },
    { id: "9", label: "Fazer acabamento", checked: false },
    { id: "10", label: "Limpar área de trabalho", checked: false },
    { id: "11", label: "Tirar fotos da instalação", checked: false },
    { id: "12", label: "Coletar assinatura do cliente", checked: false },
  ])

  const toggleItem = (id: string) => {
    setChecklist(checklist.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const itensCompletos = checklist.filter(item => item.checked).length
    const total = checklist.length
    
    alert(`Checklist enviado com sucesso!\n\nObra: ${nomeObra}\nItens completos: ${itensCompletos}/${total}`)
    
    // Resetar formulário
    setNomeObra("")
    setEndereco("")
    setResponsavel("")
    setData("")
    setObservacoes("")
    setChecklist(checklist.map(item => ({ ...item, checked: false })))
  }

  const itensCompletos = checklist.filter(item => item.checked).length
  const progresso = (itensCompletos / checklist.length) * 100

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-[#FFC107] shadow-md">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <img 
              src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/54338173-7eb3-4382-858c-36a93a93a12c.png" 
              alt="Logo ESQUADRITEMPER" 
              className="h-12 w-auto"
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">ESQUADRITEMPER</h1>
              <p className="text-gray-800 text-sm">Checklist de Instalação</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Informações da Obra */}
          <section className="bg-white border-2 border-[#FFC107] rounded-2xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <FileText className="w-6 h-6 text-[#FFC107]" />
              Informações da Obra
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <MapPin className="w-5 h-5 text-[#FFC107]" />
                  Nome da Obra
                </label>
                <input
                  type="text"
                  value={nomeObra}
                  onChange={(e) => setNomeObra(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#FFC107] focus:outline-none transition-colors"
                  placeholder="Ex: Residência Silva"
                  required
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <User className="w-5 h-5 text-[#FFC107]" />
                  Responsável
                </label>
                <input
                  type="text"
                  value={responsavel}
                  onChange={(e) => setResponsavel(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#FFC107] focus:outline-none transition-colors"
                  placeholder="Seu nome"
                  required
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <MapPin className="w-5 h-5 text-[#FFC107]" />
                  Endereço
                </label>
                <input
                  type="text"
                  value={endereco}
                  onChange={(e) => setEndereco(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#FFC107] focus:outline-none transition-colors"
                  placeholder="Endereço completo"
                  required
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <Calendar className="w-5 h-5 text-[#FFC107]" />
                  Data
                </label>
                <input
                  type="date"
                  value={data}
                  onChange={(e) => setData(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#FFC107] focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>
          </section>

          {/* Checklist */}
          <section className="bg-white border-2 border-[#FFC107] rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <ClipboardList className="w-6 h-6 text-[#FFC107]" />
                Checklist de Instalação
              </h2>
              <span className="text-lg font-semibold text-[#FFC107]">
                {itensCompletos}/{checklist.length}
              </span>
            </div>

            {/* Barra de Progresso */}
            <div className="mb-6">
              <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                <div 
                  className="bg-[#FFC107] h-full transition-all duration-300 rounded-full"
                  style={{ width: `${progresso}%` }}
                />
              </div>
              <p className="text-center text-gray-600 mt-2 font-semibold">
                {Math.round(progresso)}% completo
              </p>
            </div>

            {/* Lista de Itens */}
            <div className="space-y-3">
              {checklist.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 ${
                    item.checked
                      ? "bg-[#FFF9E6] border-[#FFC107]"
                      : "bg-white border-gray-300 hover:border-[#FFC107]"
                  }`}
                >
                  {item.checked ? (
                    <CheckCircle2 className="w-6 h-6 text-[#FFC107] flex-shrink-0" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  )}
                  <span className={`text-left font-medium ${
                    item.checked ? "text-gray-900" : "text-gray-700"
                  }`}>
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Observações */}
          <section className="bg-white border-2 border-[#FFC107] rounded-2xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Observações</h2>
            <textarea
              value={observacoes}
              onChange={(e) => setObservacoes(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#FFC107] focus:outline-none transition-colors min-h-[150px] resize-y"
              placeholder="Descreva detalhes importantes, problemas encontrados ou informações adicionais..."
            />
          </section>

          {/* Botão de Enviar */}
          <button
            type="submit"
            className="w-full bg-[#FFC107] hover:bg-[#FFB300] text-gray-900 font-bold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl text-lg"
          >
            Enviar Checklist
          </button>
        </form>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p className="font-semibold">© 2024 ESQUADRITEMPER - Todos os direitos reservados</p>
        </div>
      </footer>
    </div>
  )
}
