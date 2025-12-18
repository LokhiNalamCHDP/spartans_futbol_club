import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function ClubOfficialsAndCoaches() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isMounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-2">Club Officials and Coaches</h1>
          <p className="text-xl text-yellow-600 font-medium">Spartans Soccer Club Academy</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isMounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <section className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Club Officials</h2>
            <div className="space-y-2 text-gray-700">
              <p><span className="font-semibold">Anthony Espinosa</span> - Executive/Technical Director</p>
              <p><span className="font-semibold">Jarrett Portz</span> - Director of Operations</p>
              <p><span className="font-semibold">Ezequiel Kesiltilwe</span> - Player Development Director</p>
              <p><span className="font-semibold">Stacy Tebo</span> - Club Registrar</p>
              <p><span className="font-semibold">Paola Alvarado</span> - Club Secretary</p>
            </div>
          </section>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={isMounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Coaching Staff</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">San Luis, AZ</h3>
              <div className="space-y-2 text-gray-700">
                <p><span className="font-semibold">Juan Carlos Topete</span> - U15</p>
                <p><span className="font-semibold">Fernando Ramirez</span> - U14</p>
                <p><span className="font-semibold">Carlos Ascensio</span> - U13</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Lake Havasu, AZ</h3>
              <div className="space-y-2 text-gray-700">
                <p><span className="font-semibold">Ferdinando Biasiucci</span> - U17</p>
                <p><span className="font-semibold">Ezekiel Kesiltilwe</span> - U16</p>
                <p><span className="font-semibold">Jarrett Portz</span> - U15</p>
                <p><span className="font-semibold">José Alvarado</span> - U18</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Phoenix, AZ</h3>
              <div className="space-y-2 text-gray-700">
                <p><span className="font-semibold">Eric Morales</span> - U14</p>
                <p><span className="font-semibold">Rafael Dominguez</span> - U16</p>
                <p><span className="font-semibold">Francisco Cortez Colon</span> - U15</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Sierra Vista, AZ</h3>
              <div className="space-y-2 text-gray-700">
                <p><span className="font-semibold">Bryan Tebo</span> - U18</p>
                <p><span className="font-semibold">Stephen Settle</span> - U17</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Tucson, AZ</h3>
              <div className="space-y-2 text-gray-700">
                <p><span className="font-semibold">Tom Kruszewski</span> - U17/U18</p>
                <p><span className="font-semibold">Jesus Quintanar</span> - U15</p>
                <p><span className="font-semibold">Daniel Nunez</span> - U12/</p>
                <p><span className="font-semibold">Anthony Espinosa</span> - U16/U14</p>
                <p><span className="font-semibold">Edgar Garcia Luna</span> - U9/U10/U11</p>
                <p><span className="font-semibold">Josué Gutiérrez</span> - U13</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Nogales, AZ</h3>
              <div className="space-y-2 text-gray-700">
                <p><span className="font-semibold">Edgar Varela</span> - U16/U17</p>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={isMounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Fields</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Tood Harris Sports Complex</h3>
              <address className="not-italic text-gray-700">
                2400 S Craycroft Rd
                <br />
                Tucson, AZ 85711
              </address>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Rose Mofford Sports Complex</h3>
              <address className="not-italic text-gray-700">
                9833 N 25th Ave
                <br />
                Phoenix, AZ 85021
              </address>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Nogales Recreation Center</h3>
              <address className="not-italic text-gray-700">
                1500 N Hoboken Drive
                <br />
                Nogales, AZ 85621
              </address>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Jose Orduno Park</h3>
              <address className="not-italic text-gray-700">
                965 Park Ave
                <br />
                San Luis, AZ 85349
              </address>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Cyr Park</h3>
              <address className="not-italic text-gray-700">
                111 W Cyr Center
                <br />
                Sierra Vista, AZ 85635
              </address>
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Rotary Park</h3>
              <address className="not-italic text-gray-700">
                1400 S Smoketree Ave
                <br />
                Lake Havasu, AZ 86403
              </address>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
