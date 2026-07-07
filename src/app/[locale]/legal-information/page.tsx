import {
  ShieldCheckIcon,
  BookmarkSquareIcon,
  UserIcon,
  GlobeAltIcon,
  EnvelopeIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";

export default function LegalInformationPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center bg-indigo-100">
            <BookmarkSquareIcon className="h-8 w-8 text-vc-navy" />
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            Legal Information
          </h1>

          <p className="mt-4 text-gray-600">
            Last updated: July 2026
          </p>
        </div>

        <div className="space-y-10">
            <section>
                <div className="mb-4 flex items-center gap-3">
                <DocumentTextIcon className="h-6 w-6 text-vc-navy" />
                <h2 className="text-2xl font-semibold text-gray-900">
                   LEGAL NOTICE
                </h2>
                </div>

                <p className="mt-4 text-justify leading-7 text-gray-600">
                In compliance with the duty of information contained in article 10 of Law 34/2002, of 11 July, on Information Society Services and Electronic Commerce (LSSICE), the owner of the website, informs you of the following:
                </p>

                <ul className="mt-4 list-disc  leading-7 text-gray-600 pl-6">
                    <li>
                        <span className="font-semibold">Company name:</span>  Virtual Cave, SL
                    </li>
                    <li>
                        <span className="font-semibold">TAX ID:</span> B57979452
                    </li>
                    <li>
                        <span className="font-semibold">Address:</span> C/ Licorers 39, Oficinas 10-11, 07141 – Marratxí (Illes Balears)
                    </li>
                </ul>

                <p className="mt-4 text-justify leading-7 text-gray-600">
                Registered in the Mercantile Register of Mallorca in Volume 2676, folio 186, section 8, page number PM-79768, inscription 1.
                </p>

                <p className="mt-4 text-justify leading-7 text-gray-600">
                Within the limits established by law, Virtual Cave, SL assumes no liability for the lack of veracity, completeness, updating and accuracy of the data or information contained in its web pages.
                </p>

                <p className="mt-4 text-justify leading-7 text-gray-600">
                The contents and information do not bind Virtual Cave, SL nor do they constitute opinions, advice or legal advice of any kind as it is merely a service offered for information and dissemination purposes.
                </p>

                <p className="mt-4 text-justify leading-7 text-gray-600">
                The Internet pages of Virtual Cave, SL may contain links to other pages of third parties that Virtual Cave, SL cannot control. Therefore, Virtual Cave, SL cannot assume responsibility for the content that may appear on third party sites.
                </p>

                <p className="mt-4 text-justify leading-7 text-gray-600">
                The texts, images, sounds, animations, software and other content included in this website are the exclusive property of Virtual Cave, SL or its licensors. Any act of transmission, distribution, transfer, reproduction, storage or total or partial public communication must have the express consent of Virtual Cave, SL.
                </p>

                <p className="mt-4 text-justify leading-7 text-gray-600">
                Likewise, to access some of the services that Virtual Cave, SL offers through the website, you must provide some personal data. In compliance with the provisions of Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 on the protection of individuals with regard to the processing of personal data and on the free movement of such data, we inform you that, by completing these forms, your personal data will be stored and processed in the files of Virtual Cave, SL in order to provide and offer you our services and to inform you of improvements to the website.
                </p>

                <p className="mt-4 text-justify leading-7 text-gray-600">
                We also inform you that you may at any time exercise your rights of access, rectification, cancellation, opposition, limitation and portability of your personal data, free of charge, by sending an email to: yourdata@virtualcave.io or to the following address: C/ Licorers 39, Oficinas 10-11, 07141 – Marratxí (Illes Balears).
                </p>
            </section>
        </div>

        <div id="contact" >
            <div className="mx-auto max-w-xl lg:max-w-4xl">
            <h2 className="text-2xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">
                Contacto
            </h2>
            <div className="mt-16 flex flex-col gap-16 sm:gap-y-20 lg:flex-row">
                <form action="#" method="POST" className="lg:flex-auto">
                <div className="grid grid-cols-1 gap-x-8 gap-y-6 ">
                    <div>
                        <label htmlFor="first-name" className="block text-sm/6 font-semibold text-gray-900">
                            Nombre
                        </label>
                        <div className="mt-2.5">
                            <input
                            id="first-name"
                            name="first-name"
                            type="text"
                            autoComplete="given-name"
                            className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 backdrop-blur-sm placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                            />
                        </div>
                        <label htmlFor="website" className="block text-sm/6 mt-2.5 font-semibold text-gray-900">
                            Email
                        </label>
                        <div className="mt-2.5">
                            <input
                            id="website"
                            name="website"
                            type="url"
                            className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 backdrop-blur-sm placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                            />
                        </div>
                    </div>
                    <div className="sm:col-span-2">
                    <label htmlFor="message" className="block text-sm/6 font-semibold text-gray-900">
                        Mensaje
                    </label>
                    <div className="mt-2.5">
                        <textarea
                        id="message"
                        name="message"
                        rows={4}
                        className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 backdrop-blur-sm placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                        defaultValue={''}
                        />
                    </div>
                    </div>
                </div>

                <div className="mt-10">
                    <button
                    type="submit"
                    className="block w-full rounded-md bg-vc-magenta-primary px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-vc-magenta-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vc-magenta-primary"
                    >
                    Enviar
                    </button>
                </div>
                <p className="mt-4 text-sm/6 text-gray-500">
                    By submitting this form, I accept the terms and conditions.
                    <a href="privacy-policy" className="font-semibold whitespace-nowrap text-vc-magenta-primary">
                    Privacy Policy
                    </a>
                    .
                </p>
                </form>
            </div>
            </div>
        </div>

      </div>
    </div>
  );
}