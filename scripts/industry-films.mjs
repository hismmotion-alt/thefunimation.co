export function filmPlayer(film) {
  return `<div class="hc-player">
    <video controls playsinline preload="none" width="1920" height="1080" poster="${film.poster}" aria-label="${film.name} film" tabindex="0">
      <source src="${film.video}" type="video/mp4">
      <a href="${film.video}">Watch the ${film.name} film</a>
    </video>
    <button type="button" class="hc-play" hidden aria-label="Play the ${film.name} film">
      <span class="hc-play-label"><span class="hc-play-icon" aria-hidden="true"></span>Play film <span class="hc-runtime">${film.runtime}</span></span>
    </button>
  </div>`;
}

export function caseLink(film) {
  return `<a class="hc-text-link" href="${film.url}" aria-label="Read the ${film.caseName || film.name} case study">${film.caseName ? film.caseName + ' case study' : 'Read case study'} <span aria-hidden="true">↗</span></a>`;
}
