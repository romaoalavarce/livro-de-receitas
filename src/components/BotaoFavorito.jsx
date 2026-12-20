function BotaoFavorito({ ativo, aoClicar }) {
  return (
    <button
      className={ativo ? 'favorito favorito--ativo' : 'favorito'}
      onClick={aoClicar}
    >
      {ativo ? 'Favorita' : 'Favoritar'}
    </button>
  )
}

export default BotaoFavorito
