---
layout: beyond-scene
title: Film
permalink: /beyond/film/
description: A screening room for the films I keep returning to.
nav_parent: /beyond/         # highlights "Beyond Research" in the navigation

# ---- Scene settings, read by _layouts/beyond-scene.html and _includes/beyond/ ----
scene: film                  # colors and poster shape: [data-scene='film'] in _sass/_beyond.scss
scene_order: 2               # position on /beyond/
headline: Twenty-four frames<br>a second.
lead: Outside research, I also love films.
summary: Long journeys, quiet landscapes, and a few rock operas. A small corner of my website for the films I keep returning to.
jumps:
  label: Explore the films
  links:
    - kicker: Reel 1
      title: Favorites
      target: favorites
art:
  src: /assets/img/beyond/screening-room.svg
  alt: An illustrated film reel behind a paper card edged with sprocket holes, crossed by flowing red, gold and blue lines
  caption: Light through a dark room.
  width: 560
  height: 560
divider:
  text: Notes from the screening room
  mark: 24 FPS
closing:
  text: Always happy to talk films.
  link: Send me something to watch
  url: mailto:wang7690@purdue.edu?subject=Film%20recommendation

# Items come from _data/beyond/film.yml.
covers:
  path: /assets/img/beyond/films/
  width: 260
  height: 390
labels:
  by: director               # what `by` means here
  unit: films
  notes: Program notes       # the panel an item opens
  pick: Watch for            # before an item's `pick`
  play: Watch here           # the in-page player button
  more: View on Letterboxd   # default text for an item's extra link
---

<section class="scene-section" id="favorites" aria-labelledby="favorites-heading">
  <div class="scene-section-label"><span>1</span><p>Films I<br>return to</p></div>
  <div class="scene-section-content">
    <p class="scene-eyebrow">Reel 1</p>
    <h2 id="favorites-heading">Favorites</h2>
    <p class="scene-section-intro">Stories that stay with me.</p>
    <p class="scene-section-description">From Leone and Tarkovsky to the Coen brothers and Masaaki Yuasa: sweeping epics, slow journeys through memory, crime gone wrong, and a few rock operas.</p>
  </div>
  {% include beyond/collection.html items=site.data.beyond.film.favorites heading="On my film shelf" gaps="collapse" credit="Posters © respective rights holders. Film links lead to Letterboxd." %}
</section>
