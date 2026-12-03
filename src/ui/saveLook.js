// Composes the current frame onto the studio background with a caption and downloads it.
export function saveLook(frameUrl, pieces) {
  const image = new Image()
  image.onload = () => {
    const canvas = document.createElement('canvas')
    canvas.width = image.width
    canvas.height = image.height
    const ctx = canvas.getContext('2d')

    const glow = ctx.createRadialGradient(
      canvas.width / 2,
      canvas.height * 0.3,
      0,
      canvas.width / 2,
      canvas.height * 0.3,
      canvas.height * 0.8,
    )
    glow.addColorStop(0, '#201e22')
    glow.addColorStop(1, '#0b0b0c')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(image, 0, 0)

    const scale = canvas.width / 1440
    const pad = 48 * scale
    ctx.fillStyle = '#ece8e1'
    ctx.font = `${22 * scale}px Anurati, sans-serif`
    ctx.fillText('VENTURO', pad, pad + 22 * scale)
    ctx.fillStyle = '#a8a29b'
    ctx.font = `300 ${13 * scale}px Inter, sans-serif`
    ctx.fillText(pieces.join('  ·  '), pad, canvas.height - pad)

    const link = document.createElement('a')
    link.download = 'venturo-look.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }
  image.src = frameUrl
}
