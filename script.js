// Form navigation and logic
document.addEventListener('DOMContentLoaded', function() {
    
    // Elements
    const form = document.getElementById('qualityOfLifeForm');
    const sections = document.querySelectorAll('.form-section');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');
    const progressPercent = document.getElementById('progressPercent');
    const successModal = document.getElementById('successModal');
    
    let currentSection = 0;
    const totalSections = sections.length;
    
    // Initialize
    init();
    
    function init() {
        // Set today's date as default
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('formDate').value = today;
        
        // Show first section
        showSection(0);
        
        // Add event listeners
        prevBtn.addEventListener('click', () => changeSection(-1));
        nextBtn.addEventListener('click', () => changeSection(1));
        form.addEventListener('submit', handleSubmit);
        
        // Conditional questions logic
        setupConditionalQuestions();
        
        // Auto-save to localStorage
        setupAutoSave();
    }
    
    // Show specific section
    function showSection(n) {
        // Hide all sections
        sections.forEach(section => section.classList.remove('active'));
        
        // Show current section
        sections[n].classList.add('active');
        
        // Update buttons
        if (n === 0) {
            prevBtn.style.display = 'none';
        } else {
            prevBtn.style.display = 'inline-flex';
        }
        
        if (n === totalSections - 1) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'inline-flex';
        } else {
            nextBtn.style.display = 'inline-flex';
            submitBtn.style.display = 'none';
        }
        
        // Update progress
        updateProgress();
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Change section
    function changeSection(direction) {
        // Validate current section before moving forward
        if (direction === 1 && !validateSection(currentSection)) {
            showValidationError();
            return;
        }
        
        // Calculate new section
        const newSection = currentSection + direction;
        
        // Check bounds
        if (newSection >= 0 && newSection < totalSections) {
            currentSection = newSection;
            showSection(currentSection);
        }
    }
    
    // Validate section
    function validateSection(sectionIndex) {
        const section = sections[sectionIndex];
        const requiredInputs = section.querySelectorAll('[required]');
        
        let isValid = true;
        
        requiredInputs.forEach(input => {
            // Skip validation for conditional questions that are hidden
            const questionGroup = input.closest('.question-group');
            if (questionGroup && questionGroup.style.display === 'none') {
                return;
            }
            
            if (input.type === 'radio') {
                const name = input.name;
                const radioGroup = section.querySelectorAll(`input[name="${name}"]`);
                const isChecked = Array.from(radioGroup).some(radio => radio.checked);
                
                if (!isChecked) {
                    isValid = false;
                    // Highlight the question group
                    const questionGroup = input.closest('.question-group');
                    if (questionGroup) {
                        questionGroup.style.borderColor = 'var(--danger-color)';
                        questionGroup.style.background = '#FFEBEE';
                        
                        // Remove highlight after 3 seconds
                        setTimeout(() => {
                            questionGroup.style.borderColor = '';
                            questionGroup.style.background = '';
                        }, 3000);
                    }
                }
            } else if (input.type === 'checkbox') {
                if (!input.checked) {
                    isValid = false;
                    input.closest('.checkbox-label').style.borderColor = 'var(--danger-color)';
                    input.closest('.checkbox-label').style.background = '#FFEBEE';
                    
                    setTimeout(() => {
                        input.closest('.checkbox-label').style.borderColor = '';
                        input.closest('.checkbox-label').style.background = '';
                    }, 3000);
                }
            } else {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'var(--danger-color)';
                    
                    setTimeout(() => {
                        input.style.borderColor = '';
                    }, 3000);
                }
            }
        });
        
        return isValid;
    }
    
    // Show validation error
    function showValidationError() {
        // Create temporary error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'validation-error';
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #F44336, #E91E63);
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 9999;
            font-weight: 600;
            animation: slideInDown 0.3s ease;
        `;
        errorDiv.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Por favor, responda todas as perguntas obrigatórias desta seção';
        
        document.body.appendChild(errorDiv);
        
        // Remove after 4 seconds
        setTimeout(() => {
            errorDiv.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => errorDiv.remove(), 300);
        }, 4000);
    }
    
    // Update progress bar
    function updateProgress() {
        const progress = ((currentSection + 1) / totalSections) * 100;
        progressBar.querySelector('::before') || (progressBar.style.setProperty('--progress', progress + '%'));
        progressBar.style.setProperty('background', `linear-gradient(90deg, var(--primary-color) ${progress}%, var(--primary-light) ${progress}%)`);
        
        progressText.textContent = `Seção ${currentSection + 1} de ${totalSections}`;
        progressPercent.textContent = Math.round(progress) + '%';
    }
    
    // Setup conditional questions
    function setupConditionalQuestions() {
        // Q35 - Show only if Q34 (hair loss) is answered with value > 1
        const q34Radios = document.querySelectorAll('input[name="br23_q4"]');
        const q35Container = document.getElementById('q35_container');
        
        q34Radios.forEach(radio => {
            radio.addEventListener('change', function() {
                if (this.value > 1) {
                    q35Container.style.display = 'block';
                    q35Container.querySelector('input[type="radio"]').required = true;
                } else {
                    q35Container.style.display = 'none';
                    // Clear selection
                    const q35Radios = q35Container.querySelectorAll('input[type="radio"]');
                    q35Radios.forEach(r => r.checked = false);
                    q35Radios[0].required = false;
                }
            });
        });
        
        // Q46 - Show only if Q45 (sexually active) is answered with value > 1
        const q45Radios = document.querySelectorAll('input[name="br23_q15"]');
        const q46Container = document.getElementById('q46_container');
        
        q45Radios.forEach(radio => {
            radio.addEventListener('change', function() {
                if (this.value > 1) {
                    q46Container.style.display = 'block';
                    q46Container.querySelector('input[type="radio"]').required = true;
                } else {
                    q46Container.style.display = 'none';
                    // Clear selection
                    const q46Radios = q46Container.querySelectorAll('input[type="radio"]');
                    q46Radios.forEach(r => r.checked = false);
                    q46Radios[0].required = false;
                }
            });
        });
    }
    
    // Auto-save to localStorage
    function setupAutoSave() {
        // Load saved data on page load
        loadSavedData();
        
        // Save data on input change
        form.addEventListener('change', function(e) {
            if (e.target.matches('input, textarea, select')) {
                saveFormData();
            }
        });
    }
    
    // Save form data to localStorage
    function saveFormData() {
        const formData = new FormData(form);
        const data = {};
        
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        localStorage.setItem('qualityOfLifeForm', JSON.stringify(data));
    }
    
    // Load saved data from localStorage
    function loadSavedData() {
        const savedData = localStorage.getItem('qualityOfLifeForm');
        
        if (savedData) {
            const data = JSON.parse(savedData);
            
            Object.keys(data).forEach(key => {
                const input = form.querySelector(`[name="${key}"]`);
                
                if (input) {
                    if (input.type === 'radio') {
                        const radio = form.querySelector(`input[name="${key}"][value="${data[key]}"]`);
                        if (radio) radio.checked = true;
                    } else if (input.type === 'checkbox') {
                        input.checked = data[key] === 'on';
                    } else {
                        input.value = data[key];
                    }
                }
            });
        }
    }
    
    // Handle form submission
    function handleSubmit(e) {
        e.preventDefault();
        
        // Validate final section
        if (!validateSection(currentSection)) {
            showValidationError();
            return;
        }
        
        // Collect form data
        const formData = new FormData(form);
        const data = {};
        
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        // Add timestamp
        data.submittedAt = new Date().toISOString();
        
        // Log data (in production, this would be sent to a server)
        console.log('Form Data:', data);
        
        // Save to localStorage as submission record
        const submissions = JSON.parse(localStorage.getItem('submissions') || '[]');
        submissions.push(data);
        localStorage.setItem('submissions', JSON.stringify(submissions));
        
        // Clear auto-save data
        localStorage.removeItem('qualityOfLifeForm');
        
        // Show success modal
        showSuccessModal();
        
        // In production, send data to server:
        // sendDataToServer(data);
    }
    
    // Send data to server (placeholder function)
    function sendDataToServer(data) {
        // Example API call
        fetch('/api/quality-of-life-responses', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(result => {
            console.log('Success:', result);
            showSuccessModal();
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Erro ao enviar o formulário. Por favor, tente novamente.');
        });
    }
    
    // Show success modal
    function showSuccessModal() {
        successModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    // Close modal when clicking outside
    successModal.addEventListener('click', function(e) {
        if (e.target === successModal) {
            successModal.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        // ESC to close modal
        if (e.key === 'Escape' && successModal.style.display === 'block') {
            successModal.style.display = 'none';
            document.body.style.overflow = '';
        }
        
        // Arrow keys for navigation (optional)
        if (e.ctrlKey || e.metaKey) {
            if (e.key === 'ArrowLeft' && currentSection > 0) {
                e.preventDefault();
                changeSection(-1);
            } else if (e.key === 'ArrowRight' && currentSection < totalSections - 1) {
                e.preventDefault();
                changeSection(1);
            }
        }
    });
    
    // Add visual feedback for radio selection
    document.querySelectorAll('.radio-option').forEach(option => {
        option.addEventListener('click', function() {
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                width: 20px;
                height: 20px;
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            const rect = this.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            from {
                transform: scale(0);
                opacity: 1;
            }
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes fadeOut {
            from {
                opacity: 1;
            }
            to {
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Prevent accidental form exit
    let formModified = false;
    
    form.addEventListener('change', function() {
        formModified = true;
    });
    
    window.addEventListener('beforeunload', function(e) {
        if (formModified) {
            e.preventDefault();
            e.returnValue = '';
            return '';
        }
    });
    
    // Clear formModified on successful submission
    form.addEventListener('submit', function() {
        formModified = false;
    });
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Print functionality (optional)
    window.printForm = function() {
        window.print();
    };
    
    // Export data as JSON (for testing/admin purposes)
    window.exportFormData = function() {
        const formData = new FormData(form);
        const data = {};
        
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `questionario_${new Date().toISOString()}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
    };
    
    // Add accessibility improvements
    sections.forEach((section, index) => {
        section.setAttribute('aria-label', `Seção ${index + 1} de ${totalSections}`);
        section.setAttribute('role', 'region');
    });
    
    // Focus management
    function focusFirstInput() {
        const currentSectionEl = sections[currentSection];
        const firstInput = currentSectionEl.querySelector('input, textarea, select');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }
    }
    
    // Call focus management on section change
    const originalChangeSection = changeSection;
    changeSection = function(direction) {
        originalChangeSection(direction);
        focusFirstInput();
    };
    
    console.log('✅ Formulário de Qualidade de Vida inicializado com sucesso!');
    console.log(`📊 Total de seções: ${totalSections}`);
    console.log('💾 Auto-save ativado');
    
});