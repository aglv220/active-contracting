jQuery(document).ready( function($) {

	var mediauploader;

	$('#upload-button').on('click', function(e) {

		e.preventDefault();
		if( mediauploader ){
			mediauploader.open();
			return;
		}

		mediauploader = wp.media.frames.file_frame = wp.media({
			title: 'Cargar Imagen',
			button: {
				text: 'Elige una Imagen'
			},
			multiple: false
		});

		mediauploader.on('select', function(){
			attachment = mediauploader.state().get('selection').first().toJSON();
			$('#imagen-selec').val(attachment.url);
		});

		mediauploader.open();

	});

});
