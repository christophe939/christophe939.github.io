/* Click by Chris — site : formulaire de demande d'aide et bouton « Copier » */
(function () {
  'use strict';

  // Le relais transmet la demande dans le salon privé des demandes d'aide (Discord)
  var RELAY = 'https://relais.clickbychris.workers.dev/';
  var CONTACT = 'chris.clickby@gmail.com';

  var form = document.getElementById('cbc-form');
  var status = document.getElementById('cbc-form-status');
  var submit = document.getElementById('cbc-submit');

  function setStatus(text, ok) {
    if (!status) return;
    status.textContent = text;
    status.style.color = ok ? '#047857' : '#B91C1C';
  }

  function value(name) {
    var field = form.elements[name];
    return field ? String(field.value || '').trim() : '';
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var contact = value('contact');
      var message = value('message');
      if (!contact) {
        setStatus('Indiquez un e-mail ou un pseudo Discord pour que je puisse vous répondre.', false);
        form.elements.contact.focus();
        return;
      }
      if (message.length < 5) {
        setStatus('Décrivez votre problème en quelques mots.', false);
        form.elements.message.focus();
        return;
      }
      if (!form.elements.consent.checked) {
        setStatus('Cochez la case pour accepter que ces informations servent à vous répondre.', false);
        form.elements.consent.focus();
        return;
      }

      var payload = {
        type: 'ticket',
        app: { version: 'site' },
        ticket: {
          name: value('name'),
          contact: contact,
          category: value('category'),
          message: message,
          pc: { type: value('device') },
          website: value('website')
        }
      };

      submit.disabled = true;
      setStatus('Envoi en cours…', true);

      // Envoi en texte simple : pas de requête de vérification préalable du navigateur
      fetch(RELAY, {
        method: 'POST',
        headers: { 'content-type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          return res.json()
            .catch(function () { return {}; })
            .then(function (data) { return { status: res.status, data: data }; });
        })
        .then(function (result) {
          if (result.data && result.data.ok) {
            form.reset();
            var ref = result.data.ref ? ' (réf. ' + result.data.ref + ')' : '';
            setStatus('Merci ! Votre demande est bien partie' + ref + '. Je vous réponds au plus vite.', true);
          } else if (result.status === 429) {
            setStatus('Trop de demandes envoyées depuis cette connexion. Réessayez dans une heure, ou écrivez à ' + CONTACT + '.', false);
          } else {
            setStatus("La demande n'a pas pu partir. Réessayez dans un instant, ou écrivez à " + CONTACT + '.', false);
          }
        })
        .catch(function () {
          setStatus('Pas de connexion avec le serveur. Réessayez dans un instant, ou écrivez à ' + CONTACT + '.', false);
        })
        .then(function () {
          submit.disabled = false;
        });
    });
  }

  // Bouton « Copier » de la commande d'installation de l'outil
  var copy = document.getElementById('cbc-copy');
  if (copy && navigator.clipboard) {
    copy.addEventListener('click', function () {
      var label = copy.querySelector('span');
      navigator.clipboard.writeText(copy.getAttribute('data-copy')).then(function () {
        if (!label) return;
        label.textContent = 'Copié !';
        setTimeout(function () { label.textContent = 'Copier'; }, 2000);
      });
    });
  }
})();
