export class LinkCard {
    constructor(linkData) {
      this.link = linkData;
      this.element = this.createCardElement();
      this.attachEventListeners();
    }
  
    createCardElement() {
      const linkCard = document.createElement('div');
      linkCard.className = 'link-container';
      linkCard.innerHTML = `
        <div class='link-header'>
          <span class="emoji">
            ${this.link.emojiType === 'image'
              ? `<img src="${this.link.emoji}" alt="" style="width:25px; height:25px;">`
              : this.link.emoji
            }
          </span>
          <span class="text">${this.link.title}</span>
          <span class="toggle-icon">열기</span>
        </div>
        
        <div class="accordion-content">
          <div class="accordion-body">
            <p>${this.link.description}</p>
            <div class="accordion-actions">
              <button class="btn btn-primary" onclick="window.open('${this.link.url}', '_blank')">
                사이트 방문
              </button>
              <button class="btn btn-secondary" data-modal="${this.link.modal}">
                자세히 보기
              </button>
            </div>
          </div>
        </div>
      `;
      return linkCard;
    }
  
    attachEventListeners() {
      // 아코디언 토글 기능
      const header = this.element.querySelector('.link-header');
      header.addEventListener('click', () => {
        const container = this.element;
        const isActive = container.classList.contains('active');
  
        // 모든 카드 닫기 (다른 아코디언 닫기)
        document.querySelectorAll('.link-container').forEach(card => {
          if (card !== container) { // 현재 클릭된 카드가 아닌 경우에만 닫기
            card.classList.remove('active');
            const toggleIcon = card.querySelector('.toggle-icon');
            if (toggleIcon) toggleIcon.textContent = '열기';
          }
        });
  
        if (!isActive) {
          container.classList.add('active');
          header.querySelector('.toggle-icon').textContent = '닫기';
        } else {
          container.classList.remove('active');
          header.querySelector('.toggle-icon').textContent = '열기';
        }
      });
  
      // 모달 버튼 기능 (이 부분은 HTML 파일에서 처리하도록 그대로 두겠습니다.
      // 만약 이 부분도 LinkCard 클래스 내에서 처리하길 원하시면 말씀해주세요.)
      const modalButton = this.element.querySelector('[data-modal]');
      if (modalButton) {
        modalButton.addEventListener('click', (event) => {
          // 부모의 클릭 이벤트를 막아 아코디언이 닫히지 않도록 합니다.
          event.stopPropagation(); 
          const modalType = event.target.dataset.modal;
  
          // 모달 요소들을 전역적으로 가져오거나, 다른 방식으로 전달받아야 합니다.
          // 현재는 HTML 파일의 전역 스크립트에서 처리하는 것이 더 적합해 보입니다.
          // 예시로 window 객체에 직접 접근하여 모달을 엽니다.
          const modal = document.getElementById('modal');
          const modalTitle = document.getElementById('modalTitle');
          const modalBody = document.getElementById('modalBody');
  
          if (modal && modalTitle && modalBody) {
            modalTitle.textContent = `${modalType}`;
            modalBody.innerHTML = `<p> 내용이 입력될 예정입니다. </p>`;
            modal.classList.add('active');
          }
        });
      }
    }
  }