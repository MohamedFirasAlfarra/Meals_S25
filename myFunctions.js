 $(document).ready(function() {
    console.log('************');
    $('.detail-check').change(function() {
        console.log('Checkbox changed');
        var targetId = $(this).data('target');
        console.log('Target ID:', targetId);
        if ($(this).is(':checked')) {
            $('#' + targetId).removeClass('hidden');
            console.log('Removed hidden class');
        } else {
            $('#' + targetId).addClass('hidden');
            console.log('Added hidden class');
        }
    });

        $('#continueButton').click(function() {
            if ($('input[name="mealSelect[]"]:checked').length === 0) {
                alert('الرجاء اختيار وجبة أولاً');
                return;
            }
            $('#formContainer').slideDown(300);
            $('html, body').animate({
                scrollTop: $('#formContainer').offset().top - 100
            }, 300);
        });

        $('#orderForm').submit(function(e) {
            e.preventDefault();
            var selectedMeals = $('input[name="mealSelect[]"]:checked');
            var fullName = $('#fullName').val().trim();
            var orderDate = $('#orderDate').val().trim();
            var mobile = $('#mobile').val().trim();

            if (!fullName || !orderDate || !mobile) {
                alert('الرجاء ملء جميع الحقول المطلوبة');
                return;
            }

            var namePattern = /^[A-Za-z]+ [A-Za-z]+$/;
            if (!namePattern.test(fullName)) {
                alert('الاسم الكامل يجب أن يكون بالإنجليزية مع فراغ واحد فقط بين الاسم والكنية');
                return;
            }
            var dateValue = $('#orderDate').val();
            if (!dateValue) {
                alert('الرجاء اختيار تاريخ الطلب');
                return;
            }
            var dateObj = new Date(dateValue);
            if (isNaN(dateObj.getTime())) {
                alert('تاريخ الطلب غير صحيح');
                return;
            }
            var day = String(dateObj.getDate()).padStart(2, '0');
            var month = String(dateObj.getMonth() + 1).padStart(2, '0');
            var year = dateObj.getFullYear();
            var formattedDate = day + '-' + month + '-' + year;

            var mobilePattern = /^(09[3-6|8-9]\d{7})$/;
            if (!mobilePattern.test(mobile)) {
                alert('رقم الموبايل يجب أن يكون رقماً سورياً صالحاً (MTN أو Syriatel)');
                return;
            }

            // Validate bank account if provided
            var bankAccount = $('#bankAccount').val().trim();
            if (bankAccount && !/^0\d{5}$/.test(bankAccount)) {
                alert('رقم الحساب المصرفي يجب أن يكون 6 خانات ويبدأ بصفر');
                return;
            }

            var total = 0;
            var mealDetails = '';
            selectedMeals.each(function() {
                var mealName = $(this).val();
                var price = parseInt($(this).data('price'));
                total += price;
                mealDetails += mealName + ' ل.س\n';
            });

            var tax = total * 0.1;
            var finalTotal = total - tax;

            alert('تم استلام طلبك بنجاح\n' +
                  'الوجبات المختارة:\n' + mealDetails +
                  'مجموع المبلغ: ' + total + ' ل.س\n' +
                  'الضريبة (10%): ' + tax + ' ل.س\n' +
                  'المبلغ الإجمالي بعد حسم الضريبة: ' + finalTotal + ' ل.س\n' +
                  'الاسم: ' + fullName + '\n' +
                  'تاريخ الطلب: ' + formattedDate + '\n' +
                  'رقم الموبايل: ' + mobile + '\n' 
                 );
            $('#orderForm')[0].reset();
            $('#formContainer').hide();
            $('input[name="mealSelect[]"]').prop('checked', false);
            $('.detail-check').prop('checked', false).trigger('change');
        });
    });